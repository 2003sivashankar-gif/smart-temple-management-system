import { Router } from 'express';
import { dashboardController } from '../controllers/dashboard.controller';

const router = Router();

router.get('/metrics', dashboardController.getDashboardMetrics);
router.get('/recent-donations', dashboardController.getRecentDonations);
router.get('/upcoming-events', dashboardController.getUpcomingEvents);

export default router;