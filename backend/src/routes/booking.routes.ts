import { Router } from "express";
import BookingController from "../controllers/booking.controller";

class BookingRoutes {
    public router: Router;
    private readonly basePath: string = '/booking';
    private readonly controller: BookingController;

    constructor() {
        this.router = Router();
        this.controller = new BookingController();
        this.registerRoutes();
    }

    public registerRoutes() {
        this.router.post(`${this.basePath}`, this.controller.createBooking);
    }

}

export default BookingRoutes