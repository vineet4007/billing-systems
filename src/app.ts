import express from "express";

import usageRoutes from "./routes/usage.routes";
import invoiceRoutes from "./routes/invoice.routes";

import { InMemoryUsageRepository } from "./repository/InMemoryUsageRepository";
import { UsageService } from "./services/UsageService";
import { InvoiceService } from "./services/InvoiceService";

import { errorHandler } from "./middleware/errorHandler";
import devRoutes from "./routes/dev.routes";

const app = express();

app.use(express.json());
// app.use("/api/v1/dev", devRoutes);

const usageRepository = new InMemoryUsageRepository();

export const usageService =
    new UsageService(usageRepository);

export const invoiceService =
    new InvoiceService(usageRepository);

app.get("/health", (_, res) => {

    res.status(200).json({

        success: true,

        message: "Billing Service Running"

    });

});

app.use("/api/v1/usage", usageRoutes);
app.use("/api/v1/dev", devRoutes);

app.use("/api/v1/invoices", invoiceRoutes);

app.use(errorHandler);

export default app;