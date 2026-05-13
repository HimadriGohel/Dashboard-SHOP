const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const model = require("../backend/model/signupModel")

const MONGO_URI = "mongodb://localhost:27017/signupPage"; 
const SUPERADMIN_NAME = "superadmin";
const SUPERADMIN_EMAIL = "superadmin@example.com";
const SUPERADMIN_PASSWORD = "StrongPass123!"; 
const SUPERADMIN_ROLE = "superadmin";

async function createSuperAdmin() {
  try {
    await mongoose.connect(MONGO_URI, {
    });
    console.log("Connected to MongoDB");

    // Check if superadmin already exists
    const existing = await model.findOne({ email: SUPERADMIN_EMAIL });
    if (existing) {
      console.log("Superadmin already exists:", existing.email);
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash(SUPERADMIN_PASSWORD, 10);

    const superAdmin = new model({
      name: SUPERADMIN_NAME,
      email: SUPERADMIN_EMAIL,
      password: hashedPassword,
      role: SUPERADMIN_ROLE
    });

    await superAdmin.save();
    console.log(` Superadmin created: ${SUPERADMIN_EMAIL}`);
  } catch (err) {
    console.error(" Error creating superadmin:", err.message);
  } finally {
    mongoose.connection.close();
  }
}

createSuperAdmin();