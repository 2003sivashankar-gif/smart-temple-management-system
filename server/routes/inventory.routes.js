"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const inventory_controller_1 = __importDefault(require("../../controllers/inventory.controller"));
const router = (0, express_1.Router)();
router.get('/', inventory_controller_1.default.getAllItems);
router.get('/:id', inventory_controller_1.default.getItemById);
router.post('/', inventory_controller_1.default.createItem);
router.put('/:id', inventory_controller_1.default.updateItem);
router.delete('/:id', inventory_controller_1.default.deleteItem);
exports.default = router;
