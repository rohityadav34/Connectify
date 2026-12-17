const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
   clerkId:{
    type:String,
    required:true,
    unique:true
   },
    email:{
       type:String,
       unique:true,
       required:true 
    },
    fullName:{
        type:String,
        unique:true,
        required:true
    },
    profilePic:{
        type:String,
        required:true
    }
},{timestamps:true});

const User = mongoose.model("User",userSchema)

export default User;