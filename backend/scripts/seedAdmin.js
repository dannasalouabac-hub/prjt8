require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
async function seedAdmin() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Définissez ADMIN_EMAIL et ADMIN_PASSWORD dans .env");
  }
 await mongoose.connect(MONGO_URI);
  if (await User.exists({ role: "admin" })) {
    console.log("Un administrateur existe déjà. Aucune action effectuée.");
  } else {
    await User.create({
      firstName: "Admin",
      lastName: "Principal",
      email: ADMIN_EMAIL.trim().toLowerCase(),
      password: await bcrypt.hash(ADMIN_PASSWORD, 10),
      role: "admin"
    });
    console.log("Administrateur créé : " + ADMIN_EMAIL);
  }
  await mongoose.disconnect();
}
seedAdmin().catch((error) => {
  console.error(error.message);
  process.exit(1);
});