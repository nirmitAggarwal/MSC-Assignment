import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getSettings,
  updatePreferences
} from '../controllers/settingsController.js';

const router = express.Router();

router.get('/', isAuthenticated, getSettings);
router.post('/preferences', isAuthenticated, updatePreferences);

export default router;
