import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
    unique: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  isVerified: {
    type: Boolean,
    default: false,
  },
  isverifytoken: {
    type: String,
    default: null,
  },
  isverifytokenexpire: {
    type: Date,
    default: null,
  },
  forgotpasswordtoken: {
    type: String,
    default: null,
  },
  forgotpasswordtokenexpire: {
    type: Date,
    default: null,
  },
});

const User = mongoose.models.User || mongoose.model('User', userSchema);
export { User };