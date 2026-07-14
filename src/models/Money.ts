export class Money {
    constructor(private readonly cents: number) {}

    static zero(): Money {
        return new Money(0);
    }

    static fromDollars(amount: number): Money {
        return new Money(Math.round(amount * 100));
    }

    add(other: Money): Money {
        return new Money(this.cents + other.cents);
    }

    subtract(other: Money): Money {
        return new Money(this.cents - other.cents);
    }

    multiply(multiplier: number): Money {
        return new Money(Math.round(this.cents * multiplier));
    }

    getCents(): number {
        return this.cents;
    }

    toNumber(): number {
        return this.cents / 100;
    }

    toString(): string {
        return `$${this.toNumber().toFixed(2)}`;
    }
    toJSON() {
    return {
        cents: this.cents,
        amount: this.toNumber(),
        formatted: this.toString()
          };
        }
}