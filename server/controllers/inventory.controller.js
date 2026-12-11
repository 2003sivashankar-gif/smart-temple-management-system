"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const inventory_service_1 = __importDefault(require("../services/inventory.service"));
class InventoryController {
    async getAllItems(_req, res) {
        try {
            const items = await inventory_service_1.default.getAllItems();
            res.status(200).json(items);
        }
        catch (error) {
            res.status(500).json({ message: 'Error retrieving inventory items', error });
        }
    }
    async getItemById(req, res) {
        const { id } = req.params;
        try {
            const item = await inventory_service_1.default.getItemById(Number(id));
            if (!item) {
                return res.status(404).json({ message: 'Item not found' });
            }
            res.status(200).json(item);
        }
        catch (error) {
            res.status(500).json({ message: 'Error retrieving item', error });
        }
    }
    async createItem(req, res) {
        try {
            const newItem = await inventory_service_1.default.createItem(req.body);
            res.status(201).json(newItem);
        }
        catch (error) {
            res.status(500).json({ message: 'Error creating item', error });
        }
    }
    async updateItem(req, res) {
        const { id } = req.params;
        try {
            const updatedItem = await inventory_service_1.default.updateItem(Number(id), req.body);
            if (!updatedItem) {
                return res.status(404).json({ message: 'Item not found' });
            }
            res.status(200).json(updatedItem);
        }
        catch (error) {
            res.status(500).json({ message: 'Error updating item', error });
        }
    }
    async deleteItem(req, res) {
        const { id } = req.params;
        try {
            const deletedItem = await inventory_service_1.default.deleteItem(Number(id));
            if (!deletedItem) {
                return res.status(404).json({ message: 'Item not found' });
            }
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: 'Error deleting item', error });
        }
    }
}
exports.default = new InventoryController();
