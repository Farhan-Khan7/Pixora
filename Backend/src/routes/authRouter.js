const express = require("express");
const crypto = require("crypto");
const userModel = require("../models/user.model");
const authRouter = express.Router();
const jwt = require("jsonwebtoken");

// /api/auth/register
authRouter.post("/register", async (req, res) => {
    const { username, email, password, bio, profileImage } = req.body;

    const isUserExist = await userModel.findOne({
        $or: [{ username }, { email }],
    });

    if (isUserExist) {
        return res.status(409).json({
            message:
                "User already exists" + isUserExist.email
                    ? "Email already Exists"
                    : "Username already Exists",
        });
    }

    const hash = crypto.createHash("sha256").update(password).digest("hex");

    const user = await userModel.create({
        username,
        email,
        bio,
        profileImage,
        password: hash,
    });

    const token = jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        },
    );

    res.cookie("token", token);

    res.status(201).json({
        message: "User Registerd Successfully!",
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            bio: user.bio,
            profileImage: user.profileImage,
        },
    });
});

// /api/auth/login
authRouter.post("/login", async (req, res) => {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [{ username }, { email }],
    });

    if (!user) {
        return res.status(401).json({
            message: "User not registerd!"
        });
    }

    const hash = crypto.createHash("sha256").update(password).digest("hex");
    const isCorrectPassword = user.password === hash;

    if (!isCorrectPassword) {
        return res.status(401).json({
            message: "Incorrect Password!",
        });
    }

    const token = jwt.sign(
        {
            id: user._id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        },
    );

    res.cookie("token" , token)

    res.status(200).json({
        message : "User LoogedIn Successfully!",
        user : {
            username : user.username,
            email : user.email,
            bio : user.bio,
            profileImage : user.profileImage
        }
    })
});

module.exports = authRouter;
