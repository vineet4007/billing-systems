import { Money } from "../models/Money";
import { FlatPricingConfig } from "../models/ServiceConfig";
import { PricingStrategy } from "./PricingStrategy";

export class FlatPricingStrategy
    implements PricingStrategy<FlatPricingConfig> {

    calculate(
        quantity: number,
        config: FlatPricingConfig
    ): Money {

        return Money.fromDollars(
            quantity * config.rate
        );

    }

}