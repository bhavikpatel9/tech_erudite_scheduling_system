import AvialabilitySlots from "../repositories/availabilitySlot.repository";
import { Request, Response } from "express";
import { generalResponse } from "../utils";

export default class AvailabilitySlotController {
    private availabilitySlotRepo = new AvialabilitySlots();

    public createSlots = async (req: Request, res: Response) => {
        try {
            const { userId, date, startTime, endTime } = req.body;
            const result = await this.availabilitySlotRepo.createSlots(userId, date, startTime, endTime);
            return generalResponse(201, true, result, "Availability slot created successfully", res);
        } catch (error) {
            console.error("Error creating availability slot:", error);
            return generalResponse(500, false, null, "Internal server error", res);
        }
    }

    public getSlots = async (req: Request, res: Response) => {
        try {
            const { linkId } = req.params;
            const { date } = req.query;

            if (!linkId || !date) {
                return generalResponse(400, false, null, "linkId and date are required query parameters", res);
            }

            const result = await this.availabilitySlotRepo.getSlots(Number(linkId), String(date));
            return generalResponse(200, true, result, "Available slots retrieved successfully", res);
        } catch (error: any) {
            console.error("Error getting availability slots:", error);
            const msg = error.message || "Internal server error";
            return generalResponse(500, false, null, msg, res);
        }
    }
}
