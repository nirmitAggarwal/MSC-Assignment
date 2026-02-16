import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getConverter,
  convertLength,
  convertWeight,
  convertTemperature
} from '../controllers/converterController.js';

const router = express.Router();

router.get('/', isAuthenticated, getConverter);
router.post('/length', isAuthenticated, convertLength);
router.post('/weight', isAuthenticated, convertWeight);
router.post('/temperature', isAuthenticated, convertTemperature);

export default router;
