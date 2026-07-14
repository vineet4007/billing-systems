import { pricingConfig } from "../config/pricing.config";
import { AggregatedUsage } from "../models/AggregatedUsage";
import { Invoice } from "../models/Invoice";
import { InvoiceLine } from "../models/InvoiceLine";
import { Money } from "../models/Money";
import { UsageEvent } from "../models/UsageEvent";
import { PricingFactory } from "../pricing/PricingFactory";
import { UsageRepository } from "../repository/UsageRepository";

export class InvoiceService {

    private readonly pricingFactory = new PricingFactory();

    constructor(
        private readonly repository: UsageRepository
    ) {}

    public generateInvoice(
        userId: string,
        start: Date,
        end: Date
    ): Invoice {

        const usageEvents = this.repository.findByUserAndPeriod(
            userId,
            start,
            end
        );

        const aggregatedUsage = this.aggregateUsage(usageEvents);

        const lineItems: InvoiceLine[] = [];

        const serviceSubTotals: Record<string, Money> = {};

        let total = Money.zero();

        for (const usage of aggregatedUsage) {

            const service = pricingConfig[usage.serviceType];

            if (!service) {
                throw new Error(
                    `Pricing configuration not found for service: ${usage.serviceType}`
                );
            }

            const strategy = this.pricingFactory.getStrategy(
                service.pricingType
            );

            const amount = strategy.calculate(
                usage.quantity,
                service.config
            );

            lineItems.push({
                resourceId: usage.resourceId,
                serviceType: usage.serviceType,
                quantity: usage.quantity,
                unit: usage.unit,
                amount
            });

            const subtotal =
                serviceSubTotals[usage.serviceType] ?? Money.zero();

            serviceSubTotals[usage.serviceType] =
                subtotal.add(amount);

            total = total.add(amount);

        }

        return {
            userId,
            start,
            end,
            lineItems,
            serviceSubTotals,
            total
        };

    }

    private aggregateUsage(
        events: UsageEvent[]
    ): AggregatedUsage[] {

        const aggregated = new Map<string, AggregatedUsage>();

        for (const event of events) {

            const key = `${event.resourceId}:${event.serviceType}`;

            const existing = aggregated.get(key);

            if (existing) {

                existing.quantity += event.quantity;

            } else {

                aggregated.set(key, {
                    resourceId: event.resourceId,
                    serviceType: event.serviceType,
                    quantity: event.quantity,
                    unit: event.unit
                });

            }

        }

        return [...aggregated.values()];

    }

}