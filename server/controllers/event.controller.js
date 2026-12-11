"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const event_service_1 = __importDefault(require("../dist/services/event.service"));
class EventController {
    async createEvent(req, res) {
        try {
            const newEvent = await event_service_1.default.createEvent(req.body);
            res.status(201).json(newEvent);
        }
        catch (error) {
            res.status(500).json({ message: 'Error creating event', error });
        }
    }
    async getEvents(_req, res) {
        try {
            const events = await event_service_1.default.getEvents();
            res.status(200).json(events);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching events', error });
        }
    }
    async getEventById(req, res) {
        try {
            const eventId = Number(req.params.id);
            const event = await event_service_1.default.getEventById(eventId);
            if (!event) {
                return res.status(404).json({ message: 'Event not found' });
            }
            res.status(200).json(event);
        }
        catch (error) {
            res.status(500).json({ message: 'Error fetching event', error });
        }
    }
    async updateEvent(req, res) {
        try {
            const eventId = Number(req.params.id);
            const updatedEvent = await event_service_1.default.updateEvent(eventId, req.body);
            if (!updatedEvent) {
                return res.status(404).json({ message: 'Event not found' });
            }
            res.status(200).json(updatedEvent);
        }
        catch (error) {
            res.status(500).json({ message: 'Error updating event', error });
        }
    }
    async deleteEvent(req, res) {
        try {
            const eventId = Number(req.params.id);
            const deletedEvent = await event_service_1.default.deleteEvent(eventId);
            if (!deletedEvent) {
                return res.status(404).json({ message: 'Event not found' });
            }
            res.status(204).send();
        }
        catch (error) {
            res.status(500).json({ message: 'Error deleting event', error });
        }
    }
}
exports.default = new EventController();
