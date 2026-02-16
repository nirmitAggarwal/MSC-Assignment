import mongoose from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

const urlShortenerSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    originalUrl: {
      type: String,
      required: true
    },
    shortCode: {
      type: String,
      unique: true,
      index: true,
      default: () => uuidv4().substring(0, 8)
    },
    clicks: {
      type: Number,
      default: 0
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

urlShortenerSchema.index({ userId: 1, createdAt: -1 });

export default mongoose.model('UrlShortener', urlShortenerSchema);
