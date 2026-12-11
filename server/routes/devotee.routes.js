"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const devotee_controller_1 = __importDefault(require("../../controllers/devotee.controller"));
const router = (0, express_1.Router)();
router.post('/', devotee_controller_1.default.createDevotee);
router.get('/', devotee_controller_1.default.getAllDevotees);
router.get('/:id', devotee_controller_1.default.getDevoteeById);
router.put('/:id', devotee_controller_1.default.updateDevotee);
router.delete('/:id', devotee_controller_1.default.deleteDevotee);
exports.default = router;
