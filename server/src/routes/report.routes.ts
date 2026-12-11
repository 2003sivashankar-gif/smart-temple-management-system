import { Router } from 'express';
import { reportController } from '../controllers/report.controller';

const router = Router();

router.post('/generate', reportController.generateReport);
router.get('/', reportController.getReports);

export default router;