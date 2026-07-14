import { Router } from "express";

import { invoiceController } from "../controllers/InvoiceController";

const router = Router();

router.get("/:userId", invoiceController.generateInvoice);

export default router;