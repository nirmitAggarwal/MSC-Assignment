import mongoose from 'mongoose';

const toolStateSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    toolName: {
      type: String,
      enum: ['weather', 'password-gen', 'todo', 'converter', 'notes', 'url-shortener'],
      required: true
    },
    state: {
      type: Object,
      default: {}
    },
    lastAccessedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

// Compound index
toolStateSchema.index({ userId: 1, toolName: 1 }, { unique: true });

export default mongoose.model('ToolState', toolStateSchema);
