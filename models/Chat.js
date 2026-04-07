import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  userId: {
    type: String,   // or ObjectId if you use auth
    required: true
  },
  message: String,
  response: String
}, { timestamps: true });

const Chat = mongoose.model("Chat", chatSchema);
export default Chat;