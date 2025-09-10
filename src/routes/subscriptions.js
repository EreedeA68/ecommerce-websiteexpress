import express from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import logger from "../utils/logger.js";

const router = express.Router();

// Get all subscriptions
router.get("/subscriptions", asyncHandler(async (request, response) => {
  logger.info("Subscriptions endpoint accessed");
  
  response.json({
    success: true,
    message: "Subscriptions endpoint - not implemented yet",
    subscriptions: []
  });
}));

// Create subscription
router.post("/subscriptions", asyncHandler(async (request, response) => {
  logger.info("Create subscription endpoint accessed");
  
  response.json({
    success: true,
    message: "Subscription creation - not implemented yet"
  });
}));

export default router;