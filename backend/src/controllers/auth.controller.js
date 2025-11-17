import bcrypt from 'bcryptjs';
import { generateToken } from '../lib/utils.js';
import cloudinary from '../lib/cloudinary.js';
import Joi from 'joi';
import User from '../models/User.model.js';

// Joi register schema for validation
const registerSchema = Joi.object({
    fullName: Joi.string().min(3).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

// Joi login validation schema
const loginSchema = Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).required()
});

export const signupController = async (req, res) => {
    const { error } = registerSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message })

    try {
        const { fullName, email, password } = req.body;
        const isUser = await User.findOne({ email });
        if (isUser) return res.status(400).json({ message: 'Email already exists.'});

        const user = new User({ fullName, email, password });

        if (user) {
            // generate token helper function --- (jwt)
            generateToken(user._id, res);

            await user.save();

            res.status(201).json({
                _id: user._id,
                fullName: user.fullName,
                email: user.email,
                profilePic: user.profilePic,
                role: user.role,
            });

        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        console.error('Error in singupController: ', error.message);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export const loginController = async (req, res) => {
    const { error } = loginSchema.validate(req.body);
    if (error) return res.status(400).json({ message: error.details[0].message });

    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        if (!user || !(await user.comparePassword(password))) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // token generating helper function
        generateToken(user._id, res);

        res.status(200).json({
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            profilePic: user.profilePic,
            role: user.role,
        });
    } catch (error) {
        console.error('Error in login controller', error.message);
        res.status(500).json({ message: 'Internal Server Error'});
    }
};

export const logoutController = async (req, res) => {
    try {
        res.clearCookie('personalToken', '', { maxAge: 0 });
        res.status(200).json({ message: 'logged out successfully'});
    } catch (error) {
        console.error('Error while logging out: ', error.message);
        res.status(500).json({ message: 'Internal Server Error'});
    }
};

export const updateProfileImageController = async (req, res) => {
    try {
        const { profilePic } = req.body;
        const userId = req.user._id;

        if (!profilePic) {
            return res.status(400).json({ message: 'Profile picture is required' });
        }

        const uploadResponse = await cloudinary.uploader.upload(profilePic);
        const updatedUser = await User.findByIdAndUpdate(
            userId,
            { profilePic: uploadResponse.secure_url },
            { new: true }
        );

        res.status(200).json(updatedUser);

    } catch (error) {
        console.error('Error in updateProfileImage controller: ', error.message);
        res.status(500).json({ message: 'Internal Server Error' });
    }
};

export const updateNameController = async (req, res) => {
    try {
        const { fullName } = req.body;
        const userId = req.user._id;

        if (!fullName) return res.status(400).json({ message: 'Name cannot be empty' })

        const updateName = await User.findByIdAndUpdate(
            userId,
            {fullName: fullName},
            { new: true }
        );

        res.status(200).json(updateName);
    } catch (error) {
        console.error('Error in updating user name controller: ', error.message);
        res.status(500).json({ message: 'Server Error'});
    }
};

export const deleteAccountController = async (req, res) => {
    const userId = req.user._id;
    try {
        await User.deleteOne({ _id: userId});

        // clear token 
        res.clearCookie('token', '', {maxAge: 0});

        res.status(200).json({ message: 'Account deleted successfully'});
    } catch (error) {
        console.error('Error deleting account: ', error);
        res.status(500).json({ message: 'Server Error'});
    }
};

// check for authenticated user in each refresh page
export const checkAuthController = async (req, res) => {
    try {
        res.status(200).json(req.user);
    } catch (error) {
        console.error('Errror in checkAuthController: ', error.message);
        res.status(500).json({ message: 'Internal Server error' });
    }
};