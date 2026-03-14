import GenerateLink from "../repositories/generateLink.repository";
import { Request, Response } from "express";
import { generalResponse } from "../utils";

export default class GenerateLinkController {
    private generateLinkRepo = new GenerateLink();

    public createLink = async (req: Request, res: Response) => {
        try {
            const { userId } = req.body;
            const result = await this.generateLinkRepo.createLink(userId);
            return generalResponse(201, true, result, "Generated link created successfully", res);
        } catch (error) {
            console.error("Error creating generated link:", error);
            return generalResponse(500, false, null, "Internal server error", res);
        }
    }
}
