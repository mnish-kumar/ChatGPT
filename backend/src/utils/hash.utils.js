const crypto  = require("crypto");

function hashKey(value) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

function hashToken(refreshToken) {
  return crypto.createHash("sha256").update(refreshToken).digest("hex");
}

function expectedSignature(razorpayOrderId, razorpayPaymentId) {
  if (!razorpayOrderId || !razorpayPaymentId) {
    throw new Error("Missing required fields for signature generation"); 
  }

  return crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");
}

function generateVerificationToken() {
  return crypto.randomBytes(32).toString("hex");
}

const generateOTP = () => {
  return crypto.randomInt(0, 1000000).toString().padStart(6, '0'); // Generates a 6-digit OTP
}

const verifyOTP = (inputOtp, storedOtp) => {
  if (typeof inputOtp !== "string" || typeof storedOtp !== "string") {
    return false;
  }

  const inputHash = Buffer.from(hashKey(inputOtp), "hex");
  const storedHash = Buffer.from(storedOtp, "hex");

  return (
    inputHash.length === storedHash.length &&
    crypto.timingSafeEqual(inputHash, storedHash)
  );
}

module.exports = {
  hashKey,
  hashToken,
  expectedSignature,
  generateVerificationToken,
  generateOTP,
  verifyOTP,
};
