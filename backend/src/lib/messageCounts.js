import Message from '../models/Message.model.js';

export async function getTotalMessages() {
   return await Message.countDocuments({});
}

export async function getUserMessageCount(userId) {
   return await Message.countDocuments({
      $or: [{ senderId: userId}, { receiverId: userId}]
   });   
}

export async function getConversationCount(userA, userB) {
   return await Message.countDocuments({
      $or: [
         {senderId: userA, receiverId: userB},
         {senderId: userB, receiverId: userA}
      ]
   });
}