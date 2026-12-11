"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const recommendation_controller_1 = __importDefault(require("../../controllers/recommendation.controller"));
const router = (0, express_1.Router)();
router.get('/', recommendation_controller_1.default.getResourceRecommendations);
exports.default = router;
