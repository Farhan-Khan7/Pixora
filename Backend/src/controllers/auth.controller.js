const bcrypt = require("bcryptjs");
const userModel = require("../models/user.model");
const jwt = require("jsonwebtoken");


async function registerUser(req, res) {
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

    const hash = await bcrypt.hash(password , 10)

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
}

async function loginUser(req, res) {
    const { username, email, password } = req.body;

    const user = await userModel.findOne({
        $or: [{ username }, { email }],
    });

    if (!user) {
        return res.status(401).json({
            message: "User not registerd!"
        });
    }

    
    const isCorrectPassword = await bcrypt.compare(password , user.password)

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
}

module.exports = {
    registerUser,
    loginUser
};  