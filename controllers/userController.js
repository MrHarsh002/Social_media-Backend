import User from "../model/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { registerEmail } from "../services/emailServices.js";

dotenv.config();

export const registerUser = async (req, res) => {
    try {
        const { firstName, lastName, email, password, userName } = req.body;

        if (!firstName || !lastName || !email || !password || !userName) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const oldUser = await User.findOne({ email });
        if (oldUser) {
            return res.status(400).json({ message: "User already exists with this email" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            userName
        });

        await newUser.save();
        
        await registerEmail(email, userName);

        return res.status(201).json({
            message: "User registered successfully",
            success: true
        });

    } catch (err) {
        console.error("Error in registerUser:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and Password are required" });
        }

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid Password" });
        }

        // user data object | JWT Secret | Token Features (expiry, type, etc.) )
        const token = jwt.sign({ id: user._id, email: user.email, userName: user.userName }, process.env.JWT_SECRET, { expiresIn: '1h' });

        return res.status(200).json({
            message: "Login Successful",
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                userName: user.userName,
                postNo: user.posts?.length || 0,
                bio: user.bio || ""
            },
            token: token
        });

    } catch (err) {
        console.error("Error in loginUser:", err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        console.error("Error in getAllUsers:", error);
        res.status(500).json({ message: "Internal Server Error" });
    }
}