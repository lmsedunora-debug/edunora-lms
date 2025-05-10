const mongoose = require("mongoose");
const QRCode = require("qrcode");

const qrStudentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  parentContact: { type: String, required: true },
  grade: { type: String, required: true },
  qrUrl:{ type: String, unique: true },
});

// Middleware to generate QR code before saving
qrStudentSchema.pre("save", async function (next) {
  if (!this.qrUrl) {
    const qrData = `https://www.forsaonline.com/verify-qr/${this._id}`;
    
    // ✅ Generate a direct URL instead of Base64
    this.qrUrl = qrData ;
  }
  next();
});


module.exports = mongoose.model("QrStudent", qrStudentSchema);
