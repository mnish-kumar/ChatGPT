const userModel = require("../../models/user/user.model");

async function generateUsername(email) {
  let base = email
    .split("@")[0]
    .split(".")[0]
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "");

  let username;
  let exists = true;

  while (exists) {
    const random = Math.floor(100 + Math.random() * 900);
    username = `${base}${random}`;
    exists = await userModel.exists({ username });
  }

  return username;
}

module.exports = generateUsername;
