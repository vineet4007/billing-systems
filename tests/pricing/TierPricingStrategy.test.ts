import { TierPricingStrategy } from "../../src/pricing/TierPricingStrategy";

describe("TierPricingStrategy", () => {

    const strategy = new TierPricingStrategy();

    const config = {
        tiers: [
            { upto: 100, rate: 0.10 },
            { upto: 1000, rate: 0.08 },
            { upto: null, rate: 0.05 }
        ]
    };

    it("should bill first tier correctly", () => {

        const money = strategy.calculate(50, config);

        expect(money.getCents()).toBe(500);

    });

    it("should bill exactly first tier", () => {

        const money = strategy.calculate(100, config);

        expect(money.getCents()).toBe(1000);

    });

    it("should bill second tier correctly", () => {

        const money = strategy.calculate(120, config);

        expect(money.getCents()).toBe(1160);

    });

    it("should bill exactly 1000 units", () => {

        const money = strategy.calculate(1000, config);

        expect(money.getCents()).toBe(8200);

    });

    it("should bill beyond last tier", () => {

        const money = strategy.calculate(1500, config);

        expect(money.getCents()).toBe(10700);

    });

});