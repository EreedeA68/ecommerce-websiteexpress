import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: mongoose.Schema.Types.String,
    required: true,
    unique: true,
  },
  nickname: {
    type: mongoose.Schema.Types.String,
    required: true,
    unique: true,
  },
  password: {
    type: mongoose.Schema.Types.String,
    required: true,
  },
  firstName: {
    type: String,
    required: false,
    trim: true,
    default: null,
  },
  lastName: {
    type: String,
    required: false,
    trim: true,
    default: null,
  },
  email: {
    type: String,
    required: false,
    trim: true,
    lowercase: true,
    default: null,
  },
  phone: {
    type: String,
    required: false,
    trim: true,
    default: null,
  },
  location: {
    type: String,
    required: false,
    trim: true,
    default: null,
  },
  profileImage: {
    type: String,
    default: null,
  },
  role: {
    type: String,
    enum: ["user", "seller", "admin"],
    default: "user",
  },
  subscriptionactive: {
    type: Boolean,
    default: false,
  },
  subscriptionexpires: {
    type: Date,
    default: null,
  },
});

export const user = new mongoose.model("User", userSchema);
