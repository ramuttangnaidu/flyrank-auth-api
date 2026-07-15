const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { createUser, findUserByEmail } = require("../models/userModel");

// Register
const registerUser = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingUser = await findUserByEmail(email);

        if (existingUser) {
            return res.status(409).json({
                message: "User already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await createUser(
            username,
            email,
            hashedPassword
        );

        res.status(201).json({
            message: "User registered successfully",
            user: newUser
        });

    } catch (err) {
        res.status(500).json({
            message: "Internal Server Error"
        });
    }
};

// Login
const loginUser = async (req, res) => {

    try {

        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await findUserByEmail(email);

        if (!user) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            message: "Login successful",
            token
        });

    } catch (err) {

        res.status(500).json({
            message: "Internal Server Error"
        });

    }

};
const getProfile = async (req, res) => {

    const user = await findUserByEmail(req.user.email);

    res.json({
        id: user.id,
        username: user.username,
        email: user.email
    });

};

module.exports = {
    registerUser,
    loginUser,
    getProfile
};