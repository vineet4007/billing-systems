export interface UsageEvent {
    userId: string;
    resourceId: string;
    serviceType: string;
    quantity: number;
    unit: string;
    timestamp: Date;
}