import { Response } from "express";

//function to send general response
export const generalResponse = <T>(
    statusCode: number,
    success: boolean,
    dataObj: T,
    msg: string,
    res: Response
) => {
    return res
        .status(200)
        .json({ statusCode, success, data: dataObj, message: msg });
};
