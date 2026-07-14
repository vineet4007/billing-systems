import { PricingType } from "../models/ServiceConfig";
import { PricingStrategy } from "./PricingStrategy";

import { FlatPricingStrategy } from "./FlatPricingStrategy";
import { TierPricingStrategy } from "./TierPricingStrategy";
import { SubscriptionPricingStrategy } from "./SubscriptionPricingStrategy";

export class PricingFactory {

    private readonly strategies: Map<
        PricingType,
        PricingStrategy<any>
    > = new Map();

    constructor() {

        this.strategies.set(
            PricingType.FLAT,
            new FlatPricingStrategy()
        );

        this.strategies.set(
            PricingType.TIER,
            new TierPricingStrategy()
        );

        this.strategies.set(
            PricingType.SUBSCRIPTION,
            new SubscriptionPricingStrategy()
        );

    }

    getStrategy(type: PricingType): PricingStrategy<any> {

        const strategy = this.strategies.get(type);

        if (!strategy) {
            throw new Error(
                `Pricing strategy not found for ${type}`
            );
        }

        return strategy;

    }

}