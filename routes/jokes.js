import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getJokes,
  fetchRandomJoke,
  saveJoke,
  toggleLikeJoke,
  deleteJoke
} from '../controllers/jokesController.js';

const router = express.Router();

router.get('/', isAuthenticated, getJokes);
router.post('/fetch', isAuthenticated, fetchRandomJoke);
router.post('/save', isAuthenticated, saveJoke);
router.put('/:id/like', isAuthenticated, toggleLikeJoke);
router.delete('/:id', isAuthenticated, deleteJoke);

export default router;
