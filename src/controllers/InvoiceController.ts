import { Request, Response } from "express";

import { invoiceService } from "../app";
import { AppError } from "../utils/AppError";
import { asyncHandler } from "../utils/asyncHandler";

class InvoiceController {

    generateInvoice = asyncHandler(

        async (req: Request, res: Response) => {

            const { userId } = req.params;

            const { start, end } = req.query;

            if (!start || !end) {

                throw new AppError(
                    "start and end query parameters are required",
                    400
                );

            }

            const invoice =
                invoiceService.generateInvoice(
                    userId,
                    new Date(start as string),
                    new Date(end as string)
                );

            res.status(200).json(invoice);

        }

    );

}

export const invoiceController =
    new InvoiceController();