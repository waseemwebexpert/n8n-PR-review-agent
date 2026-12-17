import mongoose from 'mongoose';

const subscriberSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, maxlength: 100 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
  },
  { timestamps: true }
);

export default mongoose.model('Subscriber', subscriberSchema);
