import express from "express";
import { user as User } from "../mongoose/schemas/user.js";
import { product as Product } from "../mongoose/schemas/products.js";
import { subscription as Subscription } from "../mongoose/schemas/subscription.js";
import requireLogin from "../utils/middlewares.js";
import { requireRole } from "../middleware/role.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import logger from "../utils/logger.js";

const router = express.Router();

// All admin routes require login and admin role
router.use(requireLogin);
router.use(requireRole("admin"));

// Dashboard overview
router.get("/dashboard/overview", asyncHandler(async (request, response) => {
  const [
    totalUsers,
    totalSellers,
    pendingSellers,
    totalProducts,
    pendingProducts,
    activeSubscriptions,
    expiredSubscriptions
  ] = await Promise.all([
    User.countDocuments({ role: "user" }),
    User.countDocuments({ role: "seller" }),
    User.countDocuments({ sellerStatus: "pending" }),
    Product.countDocuments(),
    Product.countDocuments({ status: "pending" }),
    Subscription.countDocuments({ status: "active" }),
    Subscription.countDocuments({ status: "inactive" })
  ]);

  response.json({
    success: true,
    data: {
      users: {
        total: totalUsers,
        sellers: totalSellers,
        pendingSellers
      },
      products: {
        total: totalProducts,
        pending: pendingProducts
      },
      subscriptions: {
        active: activeSubscriptions,
        expired: expiredSubscriptions
      }
    }
  });
}));

// Get all pending seller applications
router.get("/sellers/pending", asyncHandler(async (request, response) => {
  const pendingSellers = await User.find({ sellerStatus: "pending" })
    .select("-password")
    .sort({ "sellerApplication.appliedAt": -1 });

  response.json({
    success: true,
    count: pendingSellers.length,
    sellers: pendingSellers
  });
}));

// Approve seller application
router.post("/sellers/:userId/approve", asyncHandler(async (request, response) => {
  const { userId } = request.params;
  const { adminNotes } = request.body;

  const user = await User.findById(userId);
  if (!user) {
    return response.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  if (user.sellerStatus !== "pending") {
    return response.status(400).json({
      success: false,
      message: "User is not in pending status"
    });
  }

  user.sellerStatus = "approved";
  user.role = "seller";
  user.sellerApplication.reviewedAt = new Date();
  user.sellerApplication.reviewedBy = request.user._id;
  if (adminNotes) {
    user.sellerApplication.adminNotes = adminNotes;
  }

  await user.save();

  logger.info(`Admin ${request.user.username} approved seller: ${user.username}`);

  response.json({
    success: true,
    message: "Seller application approved",
    user: {
      id: user._id,
      username: user.username,
      sellerStatus: user.sellerStatus
    }
  });
}));

// Reject seller application
router.post("/sellers/:userId/reject", asyncHandler(async (request, response) => {
  const { userId } = request.params;
  const { rejectionReason } = request.body;

  if (!rejectionReason) {
    return response.status(400).json({
      success: false,
      message: "Rejection reason is required"
    });
  }

  const user = await User.findById(userId);
  if (!user) {
    return response.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  if (user.sellerStatus !== "pending") {
    return response.status(400).json({
      success: false,
      message: "User is not in pending status"
    });
  }

  user.sellerStatus = "none";
  user.sellerApplication.reviewedAt = new Date();
  user.sellerApplication.reviewedBy = request.user._id;
  user.sellerApplication.rejectionReason = rejectionReason;

  await user.save();

  logger.info(`Admin ${request.user.username} rejected seller: ${user.username}`);

  response.json({
    success: true,
    message: "Seller application rejected",
    user: {
      id: user._id,
      username: user.username,
      sellerStatus: user.sellerStatus
    }
  });
}));

// Get all pending products
router.get("/products/pending", asyncHandler(async (request, response) => {
  const pendingProducts = await Product.find({ status: "pending" })
    .populate("seller", "username firstName lastName email")
    .sort({ createdAt: -1 });

  response.json({
    success: true,
    count: pendingProducts.length,
    products: pendingProducts
  });
}));

// Approve product
router.post("/products/:productId/approve", asyncHandler(async (request, response) => {
  const { productId } = request.params;
  const { adminNotes } = request.body;

  const product = await Product.findById(productId);
  if (!product) {
    return response.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  if (product.status !== "pending") {
    return response.status(400).json({
      success: false,
      message: "Product is not in pending status"
    });
  }

  product.status = "approved";
  product.isActive = true;
  product.moderation.reviewedAt = new Date();
  product.moderation.reviewedBy = request.user._id;
  if (adminNotes) {
    product.moderation.adminNotes = adminNotes;
  }

  await product.save();

  logger.info(`Admin ${request.user.username} approved product: ${product.name}`);

  response.json({
    success: true,
    message: "Product approved",
    product: {
      id: product._id,
      name: product.name,
      status: product.status
    }
  });
}));

// Reject product
router.post("/products/:productId/reject", asyncHandler(async (request, response) => {
  const { productId } = request.params;
  const { rejectionReason } = request.body;

  if (!rejectionReason) {
    return response.status(400).json({
      success: false,
      message: "Rejection reason is required"
    });
  }

  const product = await Product.findById(productId);
  if (!product) {
    return response.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  if (product.status !== "pending") {
    return response.status(400).json({
      success: false,
      message: "Product is not in pending status"
    });
  }

  product.status = "rejected";
  product.isActive = false;
  product.moderation.reviewedAt = new Date();
  product.moderation.reviewedBy = request.user._id;
  product.moderation.rejectionReason = rejectionReason;

  await product.save();

  logger.info(`Admin ${request.user.username} rejected product: ${product.name}`);

  response.json({
    success: true,
    message: "Product rejected",
    product: {
      id: product._id,
      name: product.name,
      status: product.status
    }
  });
}));

// Get all sellers with their subscription status
router.get("/sellers", asyncHandler(async (request, response) => {
  const { page = 1, limit = 10, status } = request.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let query = { role: "seller" };
  if (status) {
    query.sellerStatus = status;
  }

  const sellers = await User.find(query)
    .select("-password")
    .populate("subscription")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await User.countDocuments(query);

  response.json({
    success: true,
    count: sellers.length,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
    sellers
  });
}));

// Suspend seller
router.post("/sellers/:userId/suspend", asyncHandler(async (request, response) => {
  const { userId } = request.params;
  const { reason } = request.body;

  const user = await User.findById(userId);
  if (!user) {
    return response.status(404).json({
      success: false,
      message: "User not found"
    });
  }

  user.sellerStatus = "suspended";
  user.isActive = false;
  await user.save();

  // Deactivate all their products
  await Product.updateMany(
    { seller: userId },
    { isActive: false, status: "draft" }
  );

  logger.info(`Admin ${request.user.username} suspended seller: ${user.username}`);

  response.json({
    success: true,
    message: "Seller suspended",
    user: {
      id: user._id,
      username: user.username,
      sellerStatus: user.sellerStatus
    }
  });
}));

export default router;
