import { UsageEvent } from "../models/UsageEvent";

export interface UsageRepository {
    save(event: UsageEvent): void;

    findByUser(
        userId: string
    ): UsageEvent[];

    findByUserAndPeriod(
        userId: string,
        start: Date,
        end: Date
    ): UsageEvent[];

    findAll(): UsageEvent[];
}