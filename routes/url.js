import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getUrls,
  shortenUrl,
  deleteUrl,
  redirectShortUrl
} from '../controllers/urlController.js';

const router = express.Router();

router.get('/', isAuthenticated, getUrls);
router.post('/shorten', isAuthenticated, shortenUrl);
router.delete('/:id', isAuthenticated, deleteUrl);

// Public route for redirects
router.get('/:shortCode', redirectShortUrl);

export default router;
