import pool from "../config/db.config";

export default class GenerateLink {
    public createLink = async (userId: number) => {
        const query = `INSERT INTO generated_links (user_id) VALUES (?)`
        const values = [userId];
        const [result] = await pool.query(query, values);
        return result;
    }
}