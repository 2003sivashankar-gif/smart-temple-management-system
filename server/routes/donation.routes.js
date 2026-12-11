"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const donation_controller_1 = __importDefault(require("../../controllers/donation.controller"));
const router = (0, express_1.Router)();
router.post('/', donation_controller_1.default.createDonation);
router.get('/', donation_controller_1.default.getDonations);
router.get('/:id', donation_controller_1.default.getDonationById);
router.put('/:id', donation_controller_1.default.updateDonation);
router.delete('/:id', donation_controller_1.default.deleteDonation);
exports.default = router;
