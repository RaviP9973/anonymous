import mongoose, { Schema, Document } from "mongoose";

export interface Message extends Document {
  content: string;
  createdAt: Date;
}

const MessageSchema: Schema<Message> = new Schema({
  content: { 
    type: String, 
    required: true 
  },
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
});

export const MessageModel = mongoose.model<Message>("Message", MessageSchema);



export interface User extends Document {
  username: string;
  email: string;
  password: string;
  verificationCode: string;
  verificationCodeExpires: Date;
  isVerified: boolean;
  isAcceptingMessages: boolean;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema: Schema<User> = new Schema({
  username: { 
    type: String, 
    required: [true, "Username is required"] ,
    trim: true,
    unique: true,
  },
  email: { 
    type: String, 
    required: [true, "Email is required"] ,
    trim: true,
    unique: true,
    match: [/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, "Please fill a valid email address"]  
  },
  password: {
    type: String,
    required: [true, "Password is required"],
  },
  verificationCode: { 
    type: String, 
    required: [true, "Verification code is required"]
  },
  verificationCodeExpires: { 
    type: Date, 
    required: [true, "Verification code expiration date is required"]
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  isAcceptingMessages: {
    type: Boolean,
    default: true
  },
  messages: [MessageSchema],
  createdAt: { 
    type: Date, 
    default: Date.now 
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

const UserModel = (mongoose.models.User  as mongoose.Model<User> || mongoose.model<User>("User", UserSchema));

export default UserModel;