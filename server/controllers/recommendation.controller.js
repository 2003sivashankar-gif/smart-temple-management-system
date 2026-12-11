"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.recommendationController = void 0;
const recommendation_service_1 = __importDefault(require("../services/recommendation.service"));
class RecommendationController {
    async getResourceRecommendations(_req, res) {
        try {
            const recommendations = await recommendation_service_1.default.getResourceRecommendations();
            res.status(200).json(recommendations);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching recommendations', error });
        }
    }
}
exports.recommendationController = new RecommendationController();
exports.default = exports.recommendationController;
