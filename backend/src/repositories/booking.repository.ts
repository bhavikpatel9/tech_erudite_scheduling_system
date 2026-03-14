import pool from "../config/db.config";

export default class Booking {
    public createBooking = async (generated_links_id: number, booking_date: string, start_time: string, end_time: string, booked_user_name: string, booked_user_email: string) => {
        const query = `INSERT INTO bookings (generated_links_id, booking_date, start_time, end_time, booked_user_name, booked_user_email) VALUES (?, ?, ?, ?, ?, ?)`
        const values = [generated_links_id, booking_date, start_time, end_time, booked_user_name, booked_user_email];
        const [result] = await pool.query(query, values);
        return result;
    }
}