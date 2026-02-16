import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import {
  getPasswordGenerator,
  generatePassword
} from '../controllers/passwordController.js';

const router = express.Router();

router.get('/', isAuthenticated, getPasswordGenerator);
router.post('/generate', isAuthenticated, generatePassword);

export default router;
