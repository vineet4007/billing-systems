import { Money } from "./Money";
import { InvoiceLine } from "./InvoiceLine";

export interface Invoice {

    userId: string;

    start: Date;

    end: Date;

    lineItems: InvoiceLine[];

    serviceSubTotals: Record<string, Money>;

    total: Money;

}