"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const donation_service_1 = __importDefault(require("../services/donation.service"));
class DonationController {
    async createDonation(req, res) {
        try {
            const newDonation = await donation_service_1.default.createDonation(req.body);
            res.status(201).json(newDonation);
        }
        catch (error) {
            res.status(500).json({ message: 'Error creating donation', error });
        }
    }
    async getDonations(_req, res) {
        try {
            const donations = await donation_service_1.default.getAllDonations();
            res.status(200).json(donations);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching donations', error });
        }
    }
    async getDonationById(req, res) {
        try {
            const { id } = req.params;
            const donation = await donation_service_1.default.getDonationById(Number(id));
            if (!donation) {
                return res.status(404).json({ message: 'Donation not found' });
            }
            res.status(200).json(donation);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching donation', error });
        }
    }
    async updateDonation(req, res) {
        try {
            const { id } = req.params;
            const updatedDonation = await donation_service_1.default.updateDonation(Number(id), req.body);
            if (!updatedDonation) {
                return res.status(404).json({ message: 'Donation not found' });
            }
            res.status(200).json(updatedDonation);
        }
        catch (error) {
            res.status(500).json({ message: 'Error updating donation', error });
        }
    }
    async deleteDonation(req, res) {
        try {
            const { id } = req.params;
            const deletedDonation = await donation_service_1.default.deleteDonation(Number(id));
            if (!deletedDonation) {
                return res.status(404).json({ message: 'Donation not found' });
            }
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: 'Error deleting donation', error });
        }
    }
}
exports.default = new DonationController();
