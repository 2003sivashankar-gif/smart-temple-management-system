"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.dashboardController = void 0;
const dashboard_service_1 = __importDefault(require("../services/dashboard.service"));
class DashboardController {
    async getDashboardMetrics(_req, res) {
        try {
            const metrics = await dashboard_service_1.default.getDashboardMetrics();
            res.status(200).json(metrics);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching dashboard metrics', error });
        }
    }
    async getRecentDonations(_req, res) {
        try {
            const donations = await dashboard_service_1.default.getRecentDonations();
            res.status(200).json(donations);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching recent donations', error });
        }
    }
    async getUpcomingEvents(_req, res) {
        try {
            const events = await dashboard_service_1.default.getUpcomingEvents();
            res.status(200).json(events);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching upcoming events', error });
        }
    }
}
exports.dashboardController = new DashboardController();
exports.default = exports.dashboardController;
