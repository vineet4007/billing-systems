import { Money } from "../models/Money";
import { SubscriptionPricingConfig } from "../models/ServiceConfig";
import { PricingStrategy } from "./PricingStrategy";

export class SubscriptionPricingStrategy
    implements PricingStrategy<SubscriptionPricingConfig> {

    calculate(
        quantity: number,
        config: SubscriptionPricingConfig
    ): Money {

        let total =
            Money.fromDollars(config.monthlyFee);

        if (quantity > config.includedUnits) {

            const extra =
                quantity - config.includedUnits;

            total = total.add(

                Money.fromDollars(
                    extra * config.overageRate
                )

            );

        }

        return total;

    }

}