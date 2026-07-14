import { SubscriptionPricingStrategy } from "../../src/pricing/SubscriptionPricingStrategy";

describe("SubscriptionPricingStrategy", () => {

    const strategy = new SubscriptionPricingStrategy();

    const config = {
        monthlyFee: 50,
        includedUnits: 1_000_000,
        overageRate: 0.001
    };

    it("should charge only subscription", () => {

        const money = strategy.calculate(500000, config);

        expect(money.getCents()).toBe(5000);

    });

    it("should charge exactly included units", () => {

        const money = strategy.calculate(1000000, config);

        expect(money.getCents()).toBe(5000);

    });

    it("should charge overage", () => {

        const money = strategy.calculate(1200000, config);

        expect(money.getCents()).toBe(25000);

    });

});