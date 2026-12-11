"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const user_service_1 = __importDefault(require("../dist/services/user.service"));
class UserController {
    async createUser(req, res) {
        try {
            const user = await user_service_1.default.createUser(req.body);
            res.status(201).json(user);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async getUsers(_req, res) {
        try {
            const users = await user_service_1.default.getAllUsers();
            res.status(200).json(users);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async getUserById(req, res) {
        try {
            const user = await user_service_1.default.getUserById(Number(req.params.id));
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json(user);
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
    async updateUser(req, res) {
        try {
            const user = await user_service_1.default.updateUser(Number(req.params.id), req.body);
            if (!user) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json(user);
        }
        catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
    async deleteUser(req, res) {
        try {
            const result = await user_service_1.default.deleteUser(Number(req.params.id));
            if (!result) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}
exports.default = new UserController();
