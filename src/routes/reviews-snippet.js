import express from "express";
import { product as Product } from "../mongoose/schemas/products.js";

const router = express.Router();

// Return reviews as HTML snippet for htmx
router.get("/api/products/:slug/reviews/snippet", async (req, res) => {
  try {
    const product = await Product.findOne({ slug: req.params.slug }).populate({
      path: "reviews.user",
      select: "username nickname profileImage",
    });
    if (!product)
      return res
        .status(404)
        .send("<div class='text-danger'>No product found.</div>");
    if (!product.reviews.length) {
      return res.send("<div class='text-muted'>No reviews yet.</div>");
    }
    const html = product.reviews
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
    res
      .status(500)
      .send("<div class='text-danger'>Failed to load reviews.</div>");
  }
});

export default router;
