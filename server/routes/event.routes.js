"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const event_controller_1 = __importDefault(require("../controllers/event.controller"));
const router = (0, express_1.Router)();
router.post('/', event_controller_1.default.createEvent);
router.get('/', event_controller_1.default.getEvents);
router.get('/:id', event_controller_1.default.getEventById);
router.put('/:id', event_controller_1.default.updateEvent);
router.delete('/:id', event_controller_1.default.deleteEvent);
exports.default = router;
