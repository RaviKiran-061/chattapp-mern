import cloudinary from "../lib/cloudinary.js";
import { getReceiverSocketId, io } from '../lib/socket.js';
import Message from '../models/Message.model.js'
import User from "../models/User.model.js";

export const getUsersForSidebar = async (req, res) => {
    try {
        const currenetUserId = req.user._id;
        const filteredUsers = await User.find({_id: { $ne: currenetUserId }}).select('-password');

        res.status(200).json({ filteredUsers });
    } catch (error) {
        console.error('Error in fetching users on getUsersForSidebar controller', error.message);
        res.status(500).json({ message: 'Internal Server error while fetching users' });
    }
};

export const getMessages = async (req, res) => {
    try {
        const { id: userToChatId} = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: userToChatId},
                { senderId: userToChatId, receiverId: myId}
            ],
        });
        res.status(200).json(messages);
    } catch (error) {
        console.error('Error in getMessages controller: ', error.message);
        res.status(500).json({ message: 'Internal Server Error'});
    }
};

export const sendMessage = async (req, res) => {
    try {
        const { content, image } = req.body;
        const { id: receiverId } = req.params;
        const senderId = req.user._id;

        let imageUrl;
        if (image) {
            // upload base64 image to cloudinary
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }
        const newMessage = new Message({
            senderId,
            receiverId,
            content,
            image: imageUrl,
        });
        await newMessage.save();

        // real-time functionality
        const receiverSocketId = getReceiverSocketId(receiverId);
        if (receiverSocketId) {
            io.to(receiverSocketId).emit('newMessage', newMessage);
        }

        // New total message and broadcast to all connected clients
        const newTotal = await Message.countDocuments({});
        io.emit('stats.totalMessages', newTotal);

        res.status(201).json(newMessage);
    } catch (error) {
        console.error('Error in sendMessage controller: ', error.message);
        res.status(500).json({ message: 'Interval Server Error' });
    }
};