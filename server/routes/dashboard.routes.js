"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const dashboard_controller_1 = require("../../controllers/dashboard.controller");
const router = (0, express_1.Router)();
router.get('/metrics', dashboard_controller_1.dashboardController.getDashboardMetrics);
router.get('/recent-donations', dashboard_controller_1.dashboardController.getRecentDonations);
router.get('/upcoming-events', dashboard_controller_1.dashboardController.getUpcomingEvents);
exports.default = router;
