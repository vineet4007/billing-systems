import { Money } from "./Money";

export interface InvoiceLine {

    resourceId: string;

    serviceType: string;

    quantity: number;

    unit: string;

    amount: Money;

}