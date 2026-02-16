import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getWeather,
  searchWeather
} from '../controllers/weatherController.js';

const router = express.Router();

router.get('/', isAuthenticated, getWeather);
router.post('/search', isAuthenticated, searchWeather);

export default router;
