const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
  senderId:{
    type:mongoose.Schema.ObjectId,
    ref:"User",
    required:true
  },
  receiverId:{
    type:mongoose.Schema.ObjectId,
    ref:"User",
    required:true
  },
  image:{
    type:String
  },
  text:{
    type:String
  },
  video:{
    type:String
  }
},{timestamps:true});

const Message = mongoose.model("Message",messageSchema)

export default Message;