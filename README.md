# Usage-Based Billing System

A usage-based billing system built with **Node.js**, **TypeScript**, and **Express** that simulates how cloud providers bill customers for resource consumption.

The application records usage events, applies different pricing models based on service type, and generates invoices with per-resource line items, service-level subtotals, and an overall total.

The primary goal of this project was to design a clean, extensible billing engine rather than simply calculate charges.

---

## Problem Statement

Different cloud services are billed differently.

For example:

* Storage is typically billed at a flat rate per unit.
* Compute often uses tiered pricing where larger usage receives lower rates.
* APIs commonly use a monthly subscription with an included quota and overage charges.

Instead of hardcoding these rules into the billing engine, this project separates pricing logic using the Strategy Pattern, allowing new billing models to be introduced with minimal changes.

---

## Features

* Record usage events for multiple users and resources
* Support multiple billing models

  * Flat pricing
  * Tiered pricing
  * Subscription with overage
* Generate invoices for a billing period
* Aggregate usage by resource before billing
* Service-wise subtotals
* Accurate money handling using integer cents
* Config-driven pricing
* Global error handling
* Request validation using Zod
* Repository abstraction for future database support

---

## Architecture

The project follows a layered architecture to separate responsibilities.

```
                Client
                   │
                   ▼
               Controllers
                   │
                   ▼
                Services
                   │
                   ▼
             Repository Layer
                   │
                   ▼
      InMemoryUsageRepository
                   │
                   ▼
             Pricing Factory
                   │
                   ▼
          Pricing Strategies
```

Each layer has a single responsibility.

* Controllers handle HTTP requests.
* Services implement business logic.
* Repository abstracts storage.
* Pricing strategies calculate charges.
* Factory resolves the appropriate pricing strategy at runtime.

---

## Pricing Models

### Flat Pricing

Applies a fixed rate per unit.

Example:

```
400 GB-HOUR × $0.02 = $8.00
```

---

### Tiered Pricing

Different rates apply to different usage ranges.

Example configuration:

| Usage Range     | Rate  |
| --------------- | ----- |
| First 100 units | $0.10 |
| Next 900 units  | $0.08 |
| Remaining usage | $0.05 |

For 120 compute hours:

```
100 × 0.10
20 × 0.08

Total = $11.60
```

---

### Subscription with Overage

A monthly subscription includes a fixed amount of usage. Additional usage is billed separately.

Example:

```
Monthly Fee

$50

Included Usage

1,000,000 API Calls

Overage

$0.001 per call
```

---

## Design Decisions

### Strategy Pattern

Each billing model is implemented independently.

This allows new pricing models to be added without modifying existing billing logic.

```
PricingStrategy
      ▲
      │
 ┌────┼────────────┐
 │    │            │
Flat Tier Subscription
```

---

### Factory Pattern

The billing engine never directly creates pricing strategies.

Instead, the Pricing Factory resolves the correct strategy based on the configured billing type.

This keeps the invoice generation logic simple and makes the system easier to extend.

---

### Repository Pattern

Storage is abstracted behind an interface.

The current implementation uses an in-memory repository because persistence was intentionally kept out of scope for the assignment.

Replacing it with PostgreSQL, MongoDB, or DynamoDB would require changing only the repository implementation.

---

## API Endpoints

| Method | Endpoint                   | Description                         |
| ------ | -------------------------- | ----------------------------------- |
| GET    | `/health`                  | Health check                        |
| POST   | `/api/v1/usage`            | Record a usage event                |
| GET    | `/api/v1/usage`            | List recorded usage                 |
| GET    | `/api/v1/invoices/:userId` | Generate an invoice                 |
| POST   | `/api/v1/dev/seed`         | Seed sample data (development only) |

---

## Running the Project

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm run dev
```

Run the test suite:

```bash
npm test
```

Seed sample data:

```bash
curl -X POST http://localhost:3000/api/v1/dev/seed
```

Generate an invoice:

```bash
curl "http://localhost:3000/api/v1/invoices/user-1?start=2026-07-01&end=2026-08-01"
```

---

## Assumptions

* Single currency is used throughout the system.
* Money is represented using integer cents to avoid floating-point precision issues.
* Billing periods follow the **[start, end)** convention.
* Usage events may arrive out of order.
* Pricing rules are configuration-driven.
* Persistence is intentionally out of scope.

---

## Future Improvements

If this were extended into a production system, the next steps would include:

* PostgreSQL or MongoDB persistence
* Versioned pricing configurations
* Authentication and authorization
* Scheduled invoice generation
* PDF invoice export
* Tax and discount support
* Multi-currency billing
* Kafka-based event ingestion
* Docker and Kubernetes deployment

---

## Tech Stack

* Node.js
* TypeScript
* Express
* Jest
* Zod

---

This project was built as a Low-Level Design exercise with an emphasis on clean architecture, extensibility, and maintainability rather than framework-specific features.
