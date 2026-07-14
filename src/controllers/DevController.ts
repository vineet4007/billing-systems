import { Request, Response } from "express";
import { usageService } from "../app";

export class DevController {

    public seed(req: Request, res: Response): void {

        const events = [

            // USER 1

            {
                userId: "user-1",
                resourceId: "storage-1",
                serviceType: "STORAGE",
                quantity: 400,
                unit: "GB-HOUR",
                timestamp: new Date("2026-07-14T10:00:00Z")
            },

            {
                userId: "user-1",
                resourceId: "vm-1",
                serviceType: "COMPUTE",
                quantity: 120,
                unit: "HOUR",
                timestamp: new Date("2026-07-14T11:00:00Z")
            },

            {
                userId: "user-1",
                resourceId: "api-1",
                serviceType: "API",
                quantity: 1200000,
                unit: "CALL",
                timestamp: new Date("2026-07-14T12:00:00Z")
            },

            // USER 2

            {
                userId: "user-2",
                resourceId: "storage-2",
                serviceType: "STORAGE",
                quantity: 100,
                unit: "GB-HOUR",
                timestamp: new Date("2026-07-14T10:00:00Z")
            },

            {
                userId: "user-2",
                resourceId: "vm-2",
                serviceType: "COMPUTE",
                quantity: 50,
                unit: "HOUR",
                timestamp: new Date("2026-07-14T11:00:00Z")
            },

            {
                userId: "user-2",
                resourceId: "api-2",
                serviceType: "API",
                quantity: 800000,
                unit: "CALL",
                timestamp: new Date("2026-07-14T12:00:00Z")
            }

        ];

        events.forEach(event => usageService.recordUsage(event));

        res.status(201).json({
            success: true,
            message: "Sample usage data seeded",
            eventsInserted: events.length
        });

    }

}

export const devController = new DevController();