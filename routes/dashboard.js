import express from 'express';
import isAuthenticated from '../middleware/authentication.js';
import { getDashboard, getAnalytics } from '../controllers/dashboardController.js';

const router = express.Router();

router.get('/', isAuthenticated, getDashboard);
router.get('/analytics', isAuthenticated, getAnalytics);

export default router;
