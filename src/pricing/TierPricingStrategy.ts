import { Money } from "../models/Money";
import {
    Tier,
    TierPricingConfig
} from "../models/ServiceConfig";
import { PricingStrategy } from "./PricingStrategy";

export class TierPricingStrategy
    implements PricingStrategy<TierPricingConfig> {

    calculate(
        quantity: number,
        config: TierPricingConfig
    ): Money {

        let remaining = quantity;

        let previousLimit = 0;

        let total = Money.zero();

        for (const tier of config.tiers) {

            if (remaining <= 0) {
                break;
            }

            const tierLimit =
                tier.upto === null
                    ? remaining
                    : tier.upto - previousLimit;

            const billableUnits =
                Math.min(remaining, tierLimit);

            const amount =
                Money.fromDollars(
                    billableUnits * tier.rate
                );

            total = total.add(amount);

            remaining -= billableUnits;

            if (tier.upto !== null) {
                previousLimit = tier.upto;
            }

        }

        return total;

    }

}