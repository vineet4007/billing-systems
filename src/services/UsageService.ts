import { UsageEvent } from "../models/UsageEvent";
import { UsageRepository } from "../repository/UsageRepository";

export class UsageService {

    constructor(
        private readonly repository: UsageRepository
    ) {}

    recordUsage(event: UsageEvent): void {
        this.repository.save(event);
    }

    getAllUsage(): UsageEvent[] {
        return this.repository.findAll();
    }

    getUserUsage(userId: string): UsageEvent[] {
        return this.repository.findByUser(userId);
    }
}

