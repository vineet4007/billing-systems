export interface CreateUsageRequest {
    userId: string;
    resourceId: string;
    serviceType: string;
    quantity: number;
    unit: string;
    timestamp: string;
}