const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const StudentModel = require("../../lib/student");
const TeacherModel = require("../../lib/teacher");
const AdminModel = require("../../lib/admin");
const connectToDataBase = require("../../lib/mongodb");

require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET; // Use environment variables in production

// Helper function to determine user type
const findUserByEmail = async (email) => {
  await connectToDataBase();
  let user = await StudentModel.findOne({ email }).exec();
  if (!user) user = await TeacherModel.findOne({ email }).exec();
  if (!user) user = await AdminModel.findOne({ email }).exec();
  return user;
};

// Register Route
router.post("/register", async (req, res) => {
  const { name, email, password, role, phoneNumber, parentContact, subjects, permissions } = req.body;

  try {
    await connectToDataBase();

    // Check if user already exists
    const existingUser = await findUserByEmail(email);
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user based on role
    let newUser;
    if (role === "student") {
      newUser = new StudentModel({ name, email, password: hashedPassword, phoneNumber, parentContact });
    } else if (role === "teacher") {
      newUser = new TeacherModel({ name, email, password: hashedPassword, phoneNumber, subjects});
    } else if (role === "admin") {
      newUser = new AdminModel({ name, email, password: hashedPassword, phoneNumber, permissions });
    } else {
      return res.status(400).json({ message: "Invalid role" });
    }

    await newUser.save();
    res.status(201).json({ message: "User registered successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error registering user" });
  }
});

// Login Route
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await findUserByEmail(email);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.constructor.modelName.toLowerCase() }, JWT_SECRET, {
      expiresIn: "1d",
    });

    res.status(200).json({ token, message: "Login successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging in" });
  }
});

const isDeviceRegistered = (devices, newDevice) => {
  console.log("devces "+JSON.stringify(devices))
  return devices.includes(newDevice);
};

// Login Route for students
router.post("/student/login", async (req, res) => {
  const { email, password, deviceId, deviceType } = req.body;
  const newDevice = `${deviceType}-${deviceId}`; // Example: "laptop-xyz123"
  console.log("device type: "+deviceType+" deviceID: " + deviceId)
  try {
    await connectToDataBase();
    const user = await StudentModel.findOne({ email }).exec();
    if (!user) return res.status(404).json({ message: "User not found" });

    // Verify Password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return res.status(401).json({ message: "Invalid credentials" });

    const registeredDevices = user.devices || [];
    console.log("bolean if the same id is in db: "+isDeviceRegistered(registeredDevices, newDevice))

    // ✅ Step 1: Allow login if device is already registered
    if (isDeviceRegistered(registeredDevices, newDevice)) {
      const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
      return res.status(200).json({registeredDevices:registeredDevices,newDevice:newDevice, token, message: "Login successful" });
    }

    // ✅ Step 2: Check if the student can register this device
    const hasLaptop = registeredDevices.some((d) => d.startsWith("laptop"));
    const hasMobile = registeredDevices.some((d) => d.startsWith("mobile"));
    console.log("hasLaptop: " + hasLaptop);
    console.log("hasMobile: " + hasMobile);


    if (registeredDevices.length < 2) {
      // Enforce one laptop + one mobile rule
      if ((deviceType === "laptop" && hasLaptop) || (deviceType === "mobile" && hasMobile)) {
        return res.status(403).json({ message: `Only one ${deviceType} is allowed per student` });
      }

      // Register the new device
      user.devices.push(newDevice);
      await user.save();

      const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "1d" });
      return res.status(200).json({deviceId:deviceId,hasLaptop:hasLaptop,hasMobile:hasMobile, token, message: "Device registered, login successful" });
    }

    // ✅ Step 3: If two devices exist, deny login
    return res.status(403).json({ message: "Maximum device limit reached. Log in from a registered device." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error logging in" });
  }
});

module.exports = router;
