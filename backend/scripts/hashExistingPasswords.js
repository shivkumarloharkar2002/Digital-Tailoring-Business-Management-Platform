import mongoose from "mongoose";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import Database from "../Database/database.js";
import Usermodel from "../models/usermodel.js";

dotenv.config();

const isAlreadyHashed = (password) => typeof password === "string" && /^\$2[aby]\$\d{2}\$/.test(password);

// One-time migration: hash existing plaintext passwords, skip already-hashed ones.
const run = async () => {
    try {
        await Database();

        const users = await Usermodel.find();
        let hashed = 0;
        let skipped = 0;

        for (const user of users) {
            if (isAlreadyHashed(user.password)) {
                skipped++;
                continue;
            }

            const hashedPassword = await bcrypt.hash(user.password, 10);
            await Usermodel.updateOne({ _id: user._id }, { $set: { password: hashedPassword } });
            hashed++;
        }

        console.log(`Password migration complete: ${hashed} hashed, ${skipped} already hashed.`);
    }
    catch (e) {
        console.log("Password migration failed", e);
        process.exitCode = 1;
    }
    finally {
        await mongoose.disconnect();
    }
};

run();
