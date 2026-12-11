"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const report_controller_1 = require("../../controllers/report.controller");
const router = (0, express_1.Router)();
router.post('/generate', report_controller_1.reportController.generateReport);
router.get('/', report_controller_1.reportController.getReports);
exports.default = router;
