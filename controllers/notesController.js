import Note from '../models/Note.js';
import { saveActivity } from '../middleware/activityLogger.js';

export const getNotes = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const notes = await Note.find({ userId }).sort({ updatedAt: -1 });

    if (req.xhr || req.headers.accept.includes('application/json')) {
      return res.json({ notes });
    }

    res.render('tools/notes', { notes, theme: req.user?.preferences?.theme || 'dark' });
  } catch (error) {
    console.error('Get notes error:', error);
    res.status(500).json({ error: 'Failed to fetch notes' });
  }
};

export const createNote = async (req, res) => {
  try {
    const { title, content, color } = req.body;
    const userId = req.session.user.id;

    const note = new Note({
      userId,
      title: title || 'Untitled',
      content: content || '',
      color: color || 'blue'
    });

    await note.save();
    await saveActivity('notes', 'Created note', { userId, title: note.title });

    res.json({ success: true, note });
  } catch (error) {
    console.error('Create note error:', error);
    res.status(500).json({ error: 'Failed to create note' });
  }
};

export const updateNote = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, color, isPinned } = req.body;
    const userId = req.session.user.id;

    const note = await Note.findOneAndUpdate(
      { _id: id, userId },
      { title, content, color, isPinned, updatedAt: Date.now() },
      { new: true }
    );

    await saveActivity('notes', 'Updated note', { userId, title: note.title });

    res.json({ success: true, note });
  } catch (error) {
    console.error('Update note error:', error);
    res.status(500).json({ error: 'Failed to update note' });
  }
};

export const deleteNote = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.session.user.id;

    await Note.findOneAndDelete({ _id: id, userId });
    await saveActivity('notes', 'Deleted note', { userId });

    res.json({ success: true });
  } catch (error) {
    console.error('Delete note error:', error);
    res.status(500).json({ error: 'Failed to delete note' });
  }
};

export default { getNotes, createNote, updateNote, deleteNote };
