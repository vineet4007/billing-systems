import { z } from "zod";

export const createUsageSchema = z.object({
    userId: z.string().min(1),
    resourceId: z.string().min(1),
    serviceType: z.string().min(1),
    quantity: z.number().positive(),
    unit: z.string().min(1),
    timestamp: z.string().datetime()
});