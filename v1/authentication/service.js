const User = require("../../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const RefreshToken = require("../../models/RefreshToken");
const logger=require("../../utils/logger");

exports.testService = async () => {

    return {
        success: true,
        message: "Authentication Service Working"
    };

};

exports.register = async (data) => {

    // Check if user already exists
    const existingUser = await User.findOne({
        email: data.email
    });

    if (existingUser) {
        return {
            success: false,
            message: "Email already registered"
        };
    }

    // Hash Password
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // Create User
    const user = await User.create({

        name: data.name,
        email: data.email,
        password: hashedPassword,
        role: data.role || "User"

    });

    return {

        success: true,
        message: "User Registered Successfully",

        data: {
            _id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            createdAt: user.createdAt
        }

    };

};
exports.login = async (data) => {

    // Check Email
    const user = await User.findOne({

        email: data.email

    });

    if (!user) {
 logger.warn(`Login Failed - Email Not Found : ${data.email}`);
        return {
            success: false,


            message: "Invalid Email"

        };

    }

    // Compare Password
    const isMatch = await bcrypt.compare(

        data.password,

        user.password

    );

    if (!isMatch) {

        return {

            success: false,

            message: "Invalid Password"

        };

    }

    // Generate Access Token
    const accessToken = jwt.sign(

        {

            id: user._id,
            email: user.email,
            role: user.role

        },

        process.env.JWT_SECRET,

        {

            expiresIn: process.env.JWT_EXPIRES_IN

        }

    );

    // Generate Refresh Token
    const refreshToken = jwt.sign(

        {

            id: user._id

        },

        process.env.REFRESH_SECRET,

        {

            expiresIn: "7d"

        }

    );

    // Save Refresh Token in MongoDB
    await RefreshToken.create({

        userId: user._id,

        token: refreshToken,

        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

    });

    // Response
    return {

        success: true,

        message: "Login Successful",

        accessToken: accessToken,

        refreshToken: refreshToken,

        user: {

            id: user._id,

            name: user.name,

            email: user.email,

            role: user.role

        }

    };

};
exports.refreshToken = async (data) => {

    // Request se Refresh Token lo
    const { refreshToken } = data;

    // Check Refresh Token aaya hai ya nahi
    if (!refreshToken) {

        return {

            success: false,
            message: "Refresh Token Required"

        };

    }

    // Database me Refresh Token check karo
    const storedToken = await RefreshToken.findOne({

        token: refreshToken

    });

    if (!storedToken) {

        return {

            success: false,
            message: "Invalid Refresh Token"

        };

    }

    // JWT Verify
    const decoded = jwt.verify(

        refreshToken,

        process.env.REFRESH_SECRET

    );

    // User Find karo
    const user = await User.findById(decoded.id);

    if (!user) {

        return {

            success: false,
            message: "User Not Found"

        };

    }

    // Naya Access Token Generate karo
    const accessToken = jwt.sign(

        {

            id: user._id,

            email: user.email,

            role: user.role

        },

        process.env.JWT_SECRET,

        {

            expiresIn: process.env.JWT_EXPIRES_IN

        }

    );

    return {

        success: true,

        message: "New Access Token Generated",

        accessToken

    };

};
exports.getUsers = async () => {

    const users = await User.find().select("-password");

    return {

        success: true,

        count: users.length,

        data: users

    };

};

exports.getUserById = async (id) => {

    const user = await User.findById(id).select("-password");

    if (!user) {

        return {

            success: false,

            message: "User not found"

        };

    }

    return {

        success: true,

        data: user

    };

};

exports.updateUser = async (id, data) => {

     const user = await User.findByIdAndUpdate(

        id,

        data,

        {
            new: true
        }

    ).select("-password");

    if (!user) {

        return {

            success: false,

            message: "User not found"

        };

    }

    return {

        success: true,

        message: "User updated successfully",

        data: user

    };

};

exports.deleteUser = async (id) => {

    const user = await User.findByIdAndDelete(id);

    if (!user) {

        return {

            success: false,

            message: "User not found"

        };

    }

    return {

        success: true,

        message: "User deleted successfully"

    };

};
exports.profile = async (userId) => {

    const user = await User.findById(userId).select("-password");

    if (!user) {

        return {
            success: false,
            message: "User Not Found"
        };

    }

    return {

        success: true,

        data: user

    };

};