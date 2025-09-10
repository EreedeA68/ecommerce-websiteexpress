import express from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import logger from "../utils/logger.js";

const router = express.Router();

// Get all payments
router.get("/payments", asyncHandler(async (request, response) => {
  logger.info("Payments endpoint accessed");
  
  response.json({
    success: true,
    message: "Payments endpoint - not implemented yet",
    payments: []
  });
}));

// Create payment
router.post("/payments", asyncHandler(async (request, response) => {
  logger.info("Create payment endpoint accessed");
  
  response.json({
    success: true,
    message: "Payment creation - not implemented yet"
  });
}));

export default router;