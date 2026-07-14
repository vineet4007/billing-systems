import { UsageEvent } from "../models/UsageEvent";
import { UsageRepository } from "./UsageRepository";

export class InMemoryUsageRepository implements UsageRepository {

    private readonly usageEvents: UsageEvent[] = [];

    save(event: UsageEvent): void {
        this.usageEvents.push(event);
    }

    findAll(): UsageEvent[] {
        return [...this.usageEvents];
    }

    findByUser(userId: string): UsageEvent[] {
        return this.usageEvents.filter(
            event => event.userId === userId
        );
    }

    findByUserAndPeriod(
        userId: string,
        start: Date,
        end: Date
    ): UsageEvent[] {

        return this.usageEvents.filter(event => {

            return (
                event.userId === userId &&
                event.timestamp >= start &&
                event.timestamp < end
            );

        });

    }
}