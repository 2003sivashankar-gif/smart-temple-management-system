"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.reportController = void 0;
const report_service_1 = __importDefault(require("../services/report.service"));
class ReportController {
    async generateReport(req, res) {
        try {
            const reportData = await report_service_1.default.createReport(req.body);
            res.status(200).json(reportData);
        }
        catch (error) {
            res.status(500).json({ message: 'Error generating report', error });
        }
    }
    async getReports(_req, res) {
        try {
            const reports = await report_service_1.default.getAllReports();
            res.status(200).json(reports);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching reports', error });
        }
    }
    async getReportById(req, res) {
        try {
            const report = await report_service_1.default.getReportById(Number(req.params.id));
            if (!report) {
                return res.status(404).json({ message: 'Report not found' });
            }
            res.status(200).json(report);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching report', error });
        }
    }
    async deleteReport(req, res) {
        try {
            await report_service_1.default.deleteReport(Number(req.params.id));
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: 'Error deleting report', error });
        }
    }
}
exports.reportController = new ReportController();
exports.default = exports.reportController;
