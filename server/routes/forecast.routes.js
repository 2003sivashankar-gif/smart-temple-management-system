"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const forecast_controller_1 = __importDefault(require("../../controllers/forecast.controller"));
const router = (0, express_1.Router)();
router.get('/forecast', forecast_controller_1.default.getDonationForecast);
exports.default = router;
