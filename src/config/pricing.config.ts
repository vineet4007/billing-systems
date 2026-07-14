import {
    PricingType,
    ServiceConfig
} from "../models/ServiceConfig";

export const pricingConfig: Record<string, ServiceConfig> = {

    STORAGE: {
        serviceName: "Storage",
        pricingType: PricingType.FLAT,
        config: {
            rate: 0.02
        }
    },

    COMPUTE: {
        serviceName: "Compute",
        pricingType: PricingType.TIER,
        config: {
            tiers: [
                { upto: 100, rate: 0.10 },
                { upto: 1000, rate: 0.08 },
                { upto: null, rate: 0.05 }
            ]
        }
    },

    API: {
        serviceName: "API",
        pricingType: PricingType.SUBSCRIPTION,
        config: {
            monthlyFee: 50,
            includedUnits: 1_000_000,
            overageRate: 0.001
        }
    }

};