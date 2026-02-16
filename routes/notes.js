import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote
} from '../controllers/notesController.js';

const router = express.Router();

router.get('/', isAuthenticated, getNotes);
router.post('/', isAuthenticated, createNote);
router.put('/:id', isAuthenticated, updateNote);
router.delete('/:id', isAuthenticated, deleteNote);

export default router;
