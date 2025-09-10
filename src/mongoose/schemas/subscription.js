import mongoose from "mongoose";

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  plan: {
    type: String,
    enum: ["basic", "premium", "enterprise"],
    required: true
  },
  status: {
    type: String,
    enum: ["active", "inactive", "cancelled", "past_due", "unpaid"],
    default: "inactive"
  },
  stripeCustomerId: {
    type: String,
    required: true
  },
  stripeSubscriptionId: {
    type: String,
    required: true
  },
  stripePriceId: {
    type: String,
    required: true
  },
  currentPeriodStart: {
    type: Date,
    required: true
  },
  currentPeriodEnd: {
    type: Date,
    required: true
  },
  cancelAtPeriodEnd: {
    type: Boolean,
    default: false
  },
  cancelledAt: Date,
  trialStart: Date,
  trialEnd: Date,
  // Pricing
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: "usd"
  },
  interval: {
    type: String,
    enum: ["month", "year"],
    default: "month"
  },
  // Features
  features: {
    maxProducts: { type: Number, default: 10 },
    maxImagesPerProduct: { type: Number, default: 5 },
    featuredProducts: { type: Number, default: 0 },
    prioritySupport: { type: Boolean, default: false },
    analytics: { type: Boolean, default: false }
  },
  // Payment history
  payments: [{
    stripePaymentIntentId: String,
    amount: Number,
    currency: String,
    status: String,
    paidAt: Date,
    failedAt: Date,
    failureReason: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Update the updatedAt field before saving
subscriptionSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Add indexes
subscriptionSchema.index({ user: 1 });
subscriptionSchema.index({ status: 1 });
subscriptionSchema.index({ currentPeriodEnd: 1 });
subscriptionSchema.index({ stripeCustomerId: 1 });
subscriptionSchema.index({ stripeSubscriptionId: 1 });

export const subscription = mongoose.model("Subscription", subscriptionSchema);