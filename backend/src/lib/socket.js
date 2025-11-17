import { Server } from 'socket.io';
import http from 'http';
import express from 'express';
import Message from '../models/Message.model.js';
import User from '../models/User.model.js';
import { console } from 'inspector';

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: ['http://localhost:5173'],
    }
});


// used to store online users
const userSocketMap = {}; // {userId: socketId}

export function getReceiverSocketId (userId) {
    return userSocketMap[userId];
}

io.on('connect', (socket) => {
    console.log('A user connected', socket.id);

    // sends total message to frontend sockets
    (async ()=> {
        const totalMessage = await Message.countDocuments({});
        const totalUsers = await User.countDocuments({});
        socket.emit('stats.totalMessages', totalMessage);
        socket.emit('stats.totalUsers', totalUsers)
    })();

    const userId = socket.handshake.query.userId;

    if (userId) userSocketMap[userId] = socket.id;

    // io.emit() is used to send events to all the connected clients
    io.emit('getOnlineUsers', Object.keys(userSocketMap));

    socket.on('disconnect', () => {
        console.log('A user disconnected', socket.id);
        delete userSocketMap[userId];
        io.emit('getOnlineUsers', Object.keys(userSocketMap));
    });
});

export { io, app, server }