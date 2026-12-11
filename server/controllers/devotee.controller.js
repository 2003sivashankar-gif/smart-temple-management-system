"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const devotee_service_1 = __importDefault(require("../services/devotee.service"));
class DevoteeController {
    async getAllDevotees(_req, res) {
        try {
            const devotees = await devotee_service_1.default.getAllDevotees();
            res.status(200).json(devotees);
        }
        catch (error) {
            res.status(500).json({ message: 'Error retrieving devotees', error });
        }
    }
    async getDevoteeById(req, res) {
        const { id } = req.params;
        try {
            const devotee = await devotee_service_1.default.getDevoteeById(Number(id));
            if (devotee) {
                res.status(200).json(devotee);
            }
            else {
                res.status(404).json({ message: 'Devotee not found' });
            }
        }
        catch (error) {
            res.status(500).json({ message: 'Error retrieving devotee', error });
        }
    }
    async createDevotee(req, res) {
        try {
            const newDevotee = await devotee_service_1.default.createDevotee(req.body);
            res.status(201).json(newDevotee);
        }
        catch (error) {
            res.status(500).json({ message: 'Error creating devotee', error });
        }
    }
    async updateDevotee(req, res) {
        const { id } = req.params;
        try {
            const updatedDevotee = await devotee_service_1.default.updateDevotee(Number(id), req.body);
            if (updatedDevotee) {
                res.status(200).json(updatedDevotee);
            }
            else {
                res.status(404).json({ message: 'Devotee not found' });
            }
        }
        catch (error) {
            res.status(500).json({ message: 'Error updating devotee', error });
        }
    }
    async deleteDevotee(req, res) {
        const { id } = req.params;
        try {
            const deleted = await devotee_service_1.default.deleteDevotee(Number(id));
            if (deleted) {
                res.status(204).send();
            }
            else {
                res.status(404).json({ message: 'Devotee not found' });
            }
        }
        catch (error) {
            res.status(500).json({ message: 'Error deleting devotee', error });
        }
    }
}
exports.default = new DevoteeController();
