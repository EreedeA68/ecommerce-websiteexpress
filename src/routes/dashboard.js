import express from "express";
import { asyncHandler } from "../middleware/errorHandler.js";
import logger from "../utils/logger.js";

const router = express.Router();

// Get dashboard data
router.get("/dashboard", asyncHandler(async (request, response) => {
  logger.info("Dashboard endpoint accessed");
  
  response.json({
    success: true,
    message: "Dashboard endpoint - not implemented yet",
    data: {
      stats: {
        totalUsers: 0,
        totalProducts: 0,
        totalOrders: 0,
        totalRevenue: 0
      }
    }
  });
}));

export default router;