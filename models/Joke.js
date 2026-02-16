import mongoose from 'mongoose';

const jokesSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    jokeText: {
      type: String,
      required: true
    },
    jokeType: {
      type: String,
      enum: ['general', 'programming', 'dark', 'knock-knock', 'pun', 'spooky', 'Any', 'Programming', 'Dark', 'Pun', 'Knock-knock', 'Spooky'],
      default: 'general'
    },
    source: {
      type: String,
      default: 'JokeAPI'
    },
    liked: {
      type: Boolean,
      default: false
    },
    savedAt: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

jokesSchema.index({ userId: 1, savedAt: -1 });

export default mongoose.model('Joke', jokesSchema);
