export enum PricingType {
    FLAT = "FLAT",
    TIER = "TIER",
    SUBSCRIPTION = "SUBSCRIPTION"
}

export interface FlatPricingConfig {
    rate: number;
}

export interface Tier {
    upto: number | null;
    rate: number;
}

export interface TierPricingConfig {
    tiers: Tier[];
}

export interface SubscriptionPricingConfig {
    monthlyFee: number;
    includedUnits: number;
    overageRate: number;
}

export type PricingConfig =
    | FlatPricingConfig
    | TierPricingConfig
    | SubscriptionPricingConfig;

export interface ServiceConfig {
    serviceName: string;
    pricingType: PricingType;
    config: PricingConfig;
}