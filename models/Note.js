import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    content: {
      type: String,
      default: ''
    },
    color: {
      type: String,
      enum: ['blue', 'green', 'yellow', 'pink', 'purple'],
      default: 'blue'
    },
    isPinned: {
      type: Boolean,
      default: false
    },
    tags: [String],
    createdAt: {
      type: Date,
      default: Date.now
    },
    updatedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

noteSchema.index({ userId: 1, updatedAt: -1 });

export default mongoose.model('Note', noteSchema);
