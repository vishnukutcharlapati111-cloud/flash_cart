import mongoose from "mongoose";
import dotenv from "dotenv";
import bcryptjs from "bcryptjs";
import UserModel from "./models/user.model.js";

dotenv.config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Check if admin already exists
    const existingAdmin = await UserModel.findOne({ email: "admin@flashkart.com" });
    if (existingAdmin) {
      // Just update it to be absolutely sure role is ADMIN
      existingAdmin.role = "ADMIN";
      await existingAdmin.save();
      console.log("Admin exists. Role verified.");
      process.exit(0);
    }

    // Create new admin
    const salt = await bcryptjs.genSalt(10);
    const hashPassword = await bcryptjs.hash("Admin@123", salt);

    const adminUser = new UserModel({
      name: "FlashKart Admin",
      email: "admin@flashkart.com",
      password: hashPassword,
      role: "ADMIN",
      verify_email: true,
      status: "Active"
    });

    await adminUser.save();
    console.log("Admin account successfully created!");
    process.exit(0);
  } catch (error) {
    console.error("Error creating admin:", error);
    process.exit(1);
  }
}

createAdmin();
