const mongoose = require("mongoose");
const QRCode = require("qrcode");

const qrStudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  parentContact: { type: String, required: true },
  grade: { type: String, required: true },
  qrCode: { type: String, unique: true }, // Stores the QR code URL
});

// Middleware to generate QR code before saving
qrStudentSchema.pre("save", async function (next) {
  if (!this.qrCode) {
    const qrData = `https://www.forsaonline.com/verify-qr/${this._id}`;
    this.qrCode = await QRCode.toDataURL(qrData);
  }
  next();
});

module.exports = mongoose.model("QrStudent", qrStudentSchema);
