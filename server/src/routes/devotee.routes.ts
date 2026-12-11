import { Router } from 'express';
import devoteeController from '../controllers/devotee.controller';

const router = Router();

router.post('/', devoteeController.createDevotee);
router.get('/', devoteeController.getAllDevotees);
router.get('/:id', devoteeController.getDevoteeById);
router.put('/:id', devoteeController.updateDevotee);
router.delete('/:id', devoteeController.deleteDevotee);

export default router;