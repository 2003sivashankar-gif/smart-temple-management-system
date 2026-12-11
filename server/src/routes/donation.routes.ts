import { Router } from 'express';
import donationController from '../controllers/donation.controller';

const router = Router();

router.post('/', donationController.createDonation);
router.get('/', donationController.getDonations);
router.get('/:id', donationController.getDonationById);
router.put('/:id', donationController.updateDonation);
router.delete('/:id', donationController.deleteDonation);

export default router;