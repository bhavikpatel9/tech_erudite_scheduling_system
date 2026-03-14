import pool from "../config/db.config";

export default class AvialabilitySlots {
    public createSlots = async (userId: number, date: string, startTime: string, endTime: string) => {
        const query = `INSERT INTO availability_slots (user_id, date, start_time, end_time) VALUES (?, ?, ?, ?)`
        const values = [userId, date, startTime, endTime];
        const [result] = await pool.query(query, values);
        return result;
    }

    public getSlots = async (generated_links_id: number, date: string) => {
        const linkQuery = `SELECT user_id FROM generated_links WHERE id = ?`;
        const [links]: any = await pool.query(linkQuery, [generated_links_id]);

        if (links.length === 0) {
            throw new Error("Generated link not found");
        }
        const userId = links[0].user_id;

        const slotsQuery = `SELECT id, date, start_time, end_time FROM availability_slots WHERE user_id = ? AND date = ?`;
        const [slots]: any = await pool.query(slotsQuery, [userId, date]);

        const bookingsQuery = `SELECT start_time, end_time FROM bookings WHERE generated_link_id = ? AND booking_date = ?`;
        const [bookings]: any = await pool.query(bookingsQuery, [generated_links_id, date]);

        return { slots, bookings };
    }
}