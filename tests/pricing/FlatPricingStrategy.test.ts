import { FlatPricingStrategy } from "../../src/pricing/FlatPricingStrategy";

describe("FlatPricingStrategy", () => {

    const strategy = new FlatPricingStrategy();

    it("should calculate flat pricing correctly", () => {

        const money = strategy.calculate(400, {
            rate: 0.02
        });

        expect(money.getCents()).toBe(800);

    });

});