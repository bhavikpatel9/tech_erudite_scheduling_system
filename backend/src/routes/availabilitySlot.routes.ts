import { Router } from "express";
import AvailabilitySlotController from "../controllers/availabilitySlot.controller";

class AvailabilitySlotRoutes {
    public router: Router;
    private readonly basePath: string = '/availability-slot';
    private readonly controller: AvailabilitySlotController;

    constructor() {
        this.router = Router();
        this.controller = new AvailabilitySlotController();
        this.registerRoutes();
    }

    public registerRoutes() {
        this.router.post(`${this.basePath}`, this.controller.createSlots);
        this.router.get(`${this.basePath}/:linkId`, this.controller.getSlots);
    }
}

export default AvailabilitySlotRoutes;
