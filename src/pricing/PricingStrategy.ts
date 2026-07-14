import { Money } from "../models/Money";

export interface PricingStrategy<T> {
    calculate(
        quantity: number,
        config: T
    ): Money;
}