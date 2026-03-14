import BookingRepository from "../repositories/booking.repository";
import { Request, Response } from "express";
import { generalResponse } from "../utils";

export default class BookingController {
    private bookingRepo = new BookingRepository();

    public createBooking = async (req: Request, res: Response) => {
        try {
            const { generated_links_id, booking_date, start_time, end_time, booked_user_name, booked_user_email } = req.body;
            const result = await this.bookingRepo.createBooking(generated_links_id, booking_date, start_time, end_time, booked_user_name, booked_user_email);
            return generalResponse(201, true, result, "Booking created successfully", res);
        } catch (error) {
            console.error("Error creating booking:", error);
            return generalResponse(500, false, null, "Internal server error", res);
        }
    }
}
