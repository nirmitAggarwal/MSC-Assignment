import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    toolName: {
      type: String,
      enum: ['weather', 'password-gen', 'todo', 'converter', 'notes', 'url-shortener', 'jokes'],
      required: true
    },
    action: {
      type: String,
      required: true
    },
    details: {
      type: Object,
      default: {}
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    duration: {
      type: Number,
      default: 0
    }
  },
  { timestamps: true }
);

// Index for faster queries
activitySchema.index({ userId: 1, timestamp: -1 });
activitySchema.index({ userId: 1, toolName: 1 });

export default mongoose.model('Activity', activitySchema);
