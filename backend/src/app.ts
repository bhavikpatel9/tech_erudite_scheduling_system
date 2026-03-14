import express, { Application } from "express"
import BookingRoutes from "./routes/booking.routes";
import AvailabilitySlotRoutes from "./routes/availabilitySlot.routes";
import GenerateLinkRoutes from "./routes/generateLink.routes";
import http, { Server } from "http";
import pool from "./config/db.config";
import { envConfig } from "./config/env.config";
import cors from 'cors';

export default class App {
    public app: Application;
    public port: number;
    public server: Server;

    constructor(routes: Array<BookingRoutes | AvailabilitySlotRoutes | GenerateLinkRoutes>) {
        this.app = express();
        this.port = envConfig.PORT;
        this.server = http.createServer(this.app);
        this.initializeMiddleware();
        this.setUpRouters(routes);
        this.startServer();
    }

    async connectToDB() {
        try {
            const connection = await pool.getConnection();
            console.log(`Successfully connected to MySQL Database!`);
            connection.release();
        } catch (error) {
            console.error("Unable to connect to the database:", error)
        }
    }

    private initializeMiddleware() {
        this.app.use(express.json());
        this.app.use(cors());
    }

    private setUpRouters(routes: Array<BookingRoutes | AvailabilitySlotRoutes | GenerateLinkRoutes>) {
        routes.forEach(route => {
            this.app.use('/api', route.router)
        });
    }

    public startServer() {
        this.server.listen(this.port, () => {
            console.log(`Server running on port ${this.port}`);
        });
    }
}