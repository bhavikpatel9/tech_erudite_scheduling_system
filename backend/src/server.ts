import App from "./app";
import BookingRoutes from "./routes/booking.routes";
import AvailabilitySlotRoutes from "./routes/availabilitySlot.routes";
import GenerateLinkRoutes from "./routes/generateLink.routes";

(async () => {
    const app = new App([
        new BookingRoutes(),
        new AvailabilitySlotRoutes(),
        new GenerateLinkRoutes(),
    ]);
    // await app.connectToDB();
})()


