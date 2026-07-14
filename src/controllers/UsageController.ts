import { Request, Response, NextFunction } from "express";

import { usageService } from "../app";
import { createUsageSchema } from "../middleware/validate";
import { AppError } from "../utils/AppError";

export class UsageController {

    public recordUsage(
        req: Request,
        res: Response,
        next: NextFunction
    ): void {

        try {

            const result = createUsageSchema.safeParse(req.body);

            if (!result.success) {

                throw new AppError(
                    result.error.issues[0]?.message ?? "Invalid request",
                    400
                );

            }

            const data = result.data;

            usageService.recordUsage({

                userId: data.userId,

                resourceId: data.resourceId,

                serviceType: data.serviceType,

                quantity: data.quantity,

                unit: data.unit,

                timestamp: new Date(data.timestamp)

            });

            res.status(201).json({

                success: true,

                message: "Usage recorded"

            });

        } catch (error) {

            next(error);

        }

    }

    public getUsage(
        req: Request,
        res: Response,
        next: NextFunction
    ): void {

        try {

            const userId = req.query.userId as string | undefined;

            if (userId) {

                res.json(
                    usageService.getUserUsage(userId)
                );

                return;

            }

            res.json(
                usageService.getAllUsage()
            );

        } catch (error) {

            next(error);

        }

    }

}

export const usageController = new UsageController();