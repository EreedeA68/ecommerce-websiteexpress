import express from "express";
import { user as User } from "../mongoose/schemas/user.js";
import { product as Product } from "../mongoose/schemas/products.js";
import requireLogin from "../utils/middlewares.js";
import { requireRole } from "../middleware/role.js";
import { asyncHandler } from "../middleware/errorHandler.js";
import logger from "../utils/logger.js";

const router = express.Router();

// Apply to become a seller
router.post("/apply", requireLogin, asyncHandler(async (request, response) => {
  const { businessName, businessDescription, businessAddress, businessPhone, businessEmail, businessLicense } = request.body;

  // Check if user is already a seller or has pending application
  if (request.user.role === "seller" || request.user.sellerStatus === "pending") {
    return response.status(400).json({
      success: false,
      message: "You already have a seller application or are already a seller"
    });
  }

  // Update user with seller application
  const user = await User.findByIdAndUpdate(
    request.user._id,
    {
      sellerStatus: "pending",
      sellerApplication: {
        businessName,
        businessDescription,
        businessAddress,
        businessPhone,
        businessEmail,
        businessLicense,
        appliedAt: new Date()
      }
    },
    { new: true }
  );

  logger.info(`User ${user.username} applied to become a seller`);

  response.json({
    success: true,
    message: "Seller application submitted successfully",
    sellerStatus: user.sellerStatus
  });
}));

// Get seller application status
router.get("/status", requireLogin, asyncHandler(async (request, response) => {
  const user = await User.findById(request.user._id).select("sellerStatus sellerApplication role");
  
  response.json({
    success: true,
    sellerStatus: user.sellerStatus,
    role: user.role,
    application: user.sellerApplication
  });
}));

// Create product (only for approved sellers)
router.post("/products", requireLogin, requireRole("seller"), asyncHandler(async (request, response) => {
  const productData = {
    ...request.body,
    seller: request.user._id,
    status: "pending", // All products start as pending
    isActive: false // Only active after admin approval
  };

  const product = new Product(productData);
  await product.save();

  // Update seller's product count
  await User.findByIdAndUpdate(request.user._id, {
    $inc: { totalProducts: 1 }
  });

  logger.info(`Seller ${request.user.username} created product: ${product.name}`);

  response.json({
    success: true,
    message: "Product created and submitted for review",
    product
  });
}));

// Get seller's products
router.get("/products", requireLogin, requireRole("seller"), asyncHandler(async (request, response) => {
  const { page = 1, limit = 10, status } = request.query;
  const skip = (parseInt(page) - 1) * parseInt(limit);

  let query = { seller: request.user._id };
  if (status) {
    query.status = status;
  }

  const products = await Product.find(query)
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(parseInt(limit));

  const total = await Product.countDocuments(query);

  response.json({
    success: true,
    count: products.length,
    total,
    page: parseInt(page),
    pages: Math.ceil(total / parseInt(limit)),
    products
  });
}));

// Update product (only draft or rejected products)
router.put("/products/:productId", requireLogin, requireRole("seller"), asyncHandler(async (request, response) => {
  const { productId } = request.params;
  const product = await Product.findOne({
    _id: productId,
    seller: request.user._id
  });

  if (!product) {
    return response.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  // Only allow updates to draft or rejected products
  if (!["draft", "rejected"].includes(product.status)) {
    return response.status(400).json({
      success: false,
      message: "Product cannot be updated in current status"
    });
  }

  // Reset status to pending if it was rejected
  if (product.status === "rejected") {
    product.status = "pending";
    product.isActive = false;
  }

  Object.assign(product, request.body);
  await product.save();

  logger.info(`Seller ${request.user.username} updated product: ${product.name}`);

  response.json({
    success: true,
    message: "Product updated successfully",
    product
  });
}));

// Delete product
router.delete("/products/:productId", requireLogin, requireRole("seller"), asyncHandler(async (request, response) => {
  const { productId } = request.params;
  const product = await Product.findOneAndDelete({
    _id: productId,
    seller: request.user._id
  });

  if (!product) {
    return response.status(404).json({
      success: false,
      message: "Product not found"
    });
  }

  // Update seller's product count
  await User.findByIdAndUpdate(request.user._id, {
    $inc: { totalProducts: -1, activeProducts: -1 }
  });

  logger.info(`Seller ${request.user.username} deleted product: ${product.name}`);

  response.json({
    success: true,
    message: "Product deleted successfully"
  });
}));

// Get seller dashboard stats
router.get("/dashboard", requireLogin, requireRole("seller"), asyncHandler(async (request, response) => {
  const [
    totalProducts,
    pendingProducts,
    approvedProducts,
    rejectedProducts,
    soldProducts
  ] = await Promise.all([
    Product.countDocuments({ seller: request.user._id }),
    Product.countDocuments({ seller: request.user._id, status: "pending" }),
    Product.countDocuments({ seller: request.user._id, status: "approved" }),
    Product.countDocuments({ seller: request.user._id, status: "rejected" }),
    Product.countDocuments({ seller: request.user._id, status: "sold" })
  ]);

  response.json({
    success: true,
    data: {
      products: {
        total: totalProducts,
        pending: pendingProducts,
        approved: approvedProducts,
        rejected: rejectedProducts,
        sold: soldProducts
      },
      seller: {
        status: request.user.sellerStatus,
        subscription: request.user.subscription
      }
    }
  });
}));

export default router;
