"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const forecast_service_1 = __importDefault(require("../services/forecast.service"));
class ForecastController {
    async getDonationForecast(_req, res) {
        try {
            const forecastData = await forecast_service_1.default.getDonationForecast();
            res.status(200).json(forecastData);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching donation forecast', error });
        }
    }
}
exports.default = new ForecastController();
