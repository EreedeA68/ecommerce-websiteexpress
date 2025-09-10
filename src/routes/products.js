import express from "express";
import requireLogin from "../utils/middlewares.js";
import { requireRole, requireActiveSeller } from "../middleware/role.js";
import upload from "../utils/upload.js";
import { checkSchema, validationResult } from "express-validator";

import {
  productValidationSchema,
  updateProductValidationSchema,
} from "../validation/schemas.js";

import { product as Product } from "../mongoose/schemas/products.js";
const router = express.Router();

// Add a review to a product
router.post("/api/products/:slug/reviews", requireLogin, async (req, res) => {
  try {
    const { rating, comment } = req.body;
    if (!rating || !comment) {
      return res
        .status(400)
        .send({ error: "Rating and comment are required." });
    }
    const product = await Product.findOne({ slug: req.params.slug });
    if (!product) return res.status(404).send({ error: "Product not found" });
    // Prevent duplicate review by same user
    if (
      product.reviews.some((r) => r.user.toString() === req.user._id.toString())
    ) {
      return res
        .status(400)
        .send({ error: "You have already reviewed this product." });
    }
    const review = {
      user: req.user._id,
      name: req.user.nickname || req.user.username,
      rating: Number(rating),
      comment,
    };
    product.reviews.push(review);
    product.numOfReviews = product.reviews.length;
    product.ratings =
      product.reviews.reduce((acc, r) => acc + r.rating, 0) /
      product.numOfReviews;
    await product.save();
    // After saving, fetch the updated product with populated review users
    const updatedProduct = await Product.findOne({
      slug: req.params.slug,
    }).populate({
      path: "reviews.user",
      select: "username nickname profileImage",
    });
    if (!updatedProduct) {
      return res
        .status(404)
        .send("<div class='text-danger'>No product found.</div>");
    }
    // Render reviews as HTML (same as reviews-snippet)
    if (!updatedProduct.reviews.length) {
      return res.send("<div class='text-muted'>No reviews yet.</div>");
    }
    const html = updatedProduct.reviews
      .map(
        (r) => `
        <div class="border-bottom py-2">
          <div class="d-flex align-items-center mb-1">
            <img src="${
              r.user?.profileImage || "/img/default-profile.png"
            }" class="rounded-circle me-2" width="32" height="32" style="object-fit:cover;">
            <span class="fw-semibold">${
              r.user?.nickname || r.user?.username || "User"
            }</span>
            <span class="ms-2 text-warning small">${"★".repeat(
              r.rating
            )}${"☆".repeat(5 - r.rating)}</span>
          </div>
          <div class="small text-muted mb-1">${new Date(
            r.createdAt
          ).toLocaleString()}</div>
          <div>${r.comment}</div>
        </div>
      `
      )
      .join("");
    res.send(html);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});

// Get all reviews for a product
router.get("/api/products/:slug/reviews", async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate({
      path: "reviews.user",
      select: "username nickname profileImage",
    });
    if (!product) return res.status(404).send({ error: "Product not found" });
    res.send(product.reviews);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
// HTMX: Return product cards as HTML snippet
router.get("/api/products/snippet", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 }).limit(24);
    let html = "";
    if (products.length === 0) {
      html = `<div class='col-12 text-center text-muted py-5'>No products found.</div>`;
    } else {
      html = products
        .map(
          (product) => `
        <div class='col-md-4 col-lg-3'>
          <div class='card h-100 shadow-sm'>
            <img src='${
              (product.images && product.images[0]?.url) || "/img/no-image.png"
            }' class='card-img-top' alt='${
            product.name
          }' style='object-fit:cover; height:200px;'>
            <div class='card-body d-flex flex-column'>
              <h5 class='card-title mb-2'>${product.name}</h5>
              <p class='card-text text-muted small mb-2'>${
                product.category || ""
              }</p>
              <p class='fw-bold mb-2'>$${product.price}</p>
              <a href='product-detail.html?slug=${
                product.slug
              }' class='btn btn-primary mt-auto'>View Details</a>
            </div>
          </div>
        </div>
      `
        )
        .join("");
    }
    res.send(html);
  } catch (error) {
    res
      .status(500)
      .send(
        "<div class='col-12 text-danger text-center py-5'>Failed to load products.</div>"
      );
  }
});

router.get("/api/products", async (request, response) => {
  try {
    const products = await Product.find().populate({
      path: "user",
      select: "username profileImage",
    });
    return response.send(products);
  } catch (error) {
    console.log(error);
    return response.status(500).send(error);
  }
});

router.post(
  "/api/products",
  requireLogin,
  requireActiveSeller(),
  upload.array("images", 5), // up to 5 images
  checkSchema(productValidationSchema),
  async (request, response) => {
    const result = validationResult(request);
    if (!result.isEmpty()) {
      // Delete uploaded files if validation fails
      if (request.files && request.files.length > 0) {
        const fs = await import("fs/promises");
        for (const file of request.files) {
          try {
            await fs.unlink(`./uploads/${file.filename}`);
          } catch (err) {
            // Ignore file deletion errors
          }
        }
      }
      return response.status(400).send(result.array());
    }
    const data = matchedData(request);
    // Save image file paths
    if (request.files && request.files.length > 0) {
      data.images = request.files.map((file) => ({
        public_id: file.filename,
        url: `/uploads/${file.filename}`,
      }));
    }
    // Set the user field to the logged-in user's ID
    data.user = request.user._id;
    try {
      const product = new Product(data);
      await product.save();
      return response.status(201).send(product);
    } catch (error) {
      // Delete uploaded files if product save fails
      if (request.files && request.files.length > 0) {
        const fs = await import("fs/promises");
        for (const file of request.files) {
          try {
            await fs.unlink(`./uploads/${file.filename}`);
          } catch (err) {
            // Ignore file deletion errors
          }
        }
      }
      return response.status(500).send(error);
    }
  }
);
router.get("/api/products/:slug", async (request, response) => {
  try {
    const product = await Product.findOne({
      slug: request.params.slug,
    }).populate({
      path: "user",
      select: "username profileImage _id",
    });
    if (!product)
      return response.status(404).send({ message: "product is not found" });
    response.send(product);
  } catch (error) {
    console.log(error);
    return response.status(500).send(error);
  }
});

router.get("/api/products/category/:category", async (request, response) => {
  try {
    const products = await Product.find().populate({
      path: "user",
      select: "username profileImage",
    });
    return response.send(products);
  } catch (error) {
    return response.status(500).send({ error: error.message });
  }
});

// Get all products by a seller (userId)
router.get("/api/products/seller/:userId", async (req, res) => {
  try {
    const products = await Product.find({ user: req.params.userId }).populate({
      path: "user",
      select: "username profileImage",
    });
    res.send(products);
  } catch (error) {
    res.status(500).send({ error: error.message });
  }
});
router.delete(
  "/api/products/:slug",
  requireLogin,
  requireActiveSeller(),
  async (request, response) => {
    try {
      const product = await Product.findOneAndDelete({
        slug: request.params.slug,
      });
      if (!product)
        return response.status(404).send({ message: "Product not found" });
      response.send({ message: "Product deleted successfully" });
    } catch (error) {
      console.log(error);
      return response.status(500).send(error);
    }
  }
);
router.patch(
  "/api/products/:slug",
  requireLogin,
  requireActiveSeller(),
  checkSchema(updateProductValidationSchema),
  async (request, response) => {
    const errors = validationResult(request);
    if (!errors.isEmpty()) return response.status(400).send(errors.array());
    const data = matchedData(request);
    try {
      const updatedproduct = await Product.findOneAndUpdate(
        { slug: request.params.slug },
        data,
        { new: true, runValidators: true }
      );
      if (!updatedproduct) {
        return response.status(404).send({ message: "Product not found" });
      }
      return response.send({
        message: "product updated successfully",
        product: updatedproduct,
      });
    } catch (error) {
      return response.status(500).send(error);
    }
  }
);

export default router;
