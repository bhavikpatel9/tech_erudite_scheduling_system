import { Router } from "express";
import GenerateLinkController from "../controllers/generateLink.controller";

class GenerateLinkRoutes {
    public router: Router;
    private readonly basePath: string = '/generate-link';
    private readonly controller: GenerateLinkController;

    constructor() {
        this.router = Router();
        this.controller = new GenerateLinkController();
        this.registerRoutes();
    }

    public registerRoutes() {
        this.router.post(`${this.basePath}`, this.controller.createLink);
    }
}

export default GenerateLinkRoutes;
