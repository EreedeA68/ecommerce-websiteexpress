import Stripe from 'stripe';
import { config } from '../../config.js';
import logger from '../utils/logger.js';

const stripe = new Stripe(config.stripe.secretKey);

export class PaymentService {
  // Create payment intent for Stripe
  static async createPaymentIntent(amount, currency = 'usd', metadata = {}) {
    try {
      const paymentIntent = await stripe.paymentIntents.create({
        amount: Math.round(amount * 100), // Convert to cents
        currency,
        metadata,
        automatic_payment_methods: {
          enabled: true,
        },
      });

      logger.info(`Payment intent created: ${paymentIntent.id} for amount: ${amount}`);
      return {
        success: true,
        clientSecret: paymentIntent.client_secret,
        paymentIntentId: paymentIntent.id
      };
    } catch (error) {
      logger.error('Stripe payment intent creation failed:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Confirm payment intent
  static async confirmPaymentIntent(paymentIntentId) {
    try {
      const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        logger.info(`Payment confirmed: ${paymentIntentId}`);
        return {
          success: true,
          paymentIntent
        };
      } else {
        return {
          success: false,
          error: `Payment not completed. Status: ${paymentIntent.status}`
        };
      }
    } catch (error) {
      logger.error('Stripe payment confirmation failed:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Create refund
  static async createRefund(paymentIntentId, amount = null) {
    try {
      const refund = await stripe.refunds.create({
        payment_intent: paymentIntentId,
        amount: amount ? Math.round(amount * 100) : undefined, // Convert to cents
      });

      logger.info(`Refund created: ${refund.id} for payment: ${paymentIntentId}`);
      return {
        success: true,
        refund
      };
    } catch (error) {
      logger.error('Stripe refund creation failed:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Verify webhook signature
  static verifyWebhookSignature(payload, signature) {
    try {
      const event = stripe.webhooks.constructEvent(
        payload,
        signature,
        config.stripe.webhookSecret
      );
      return { success: true, event };
    } catch (error) {
      logger.error('Webhook signature verification failed:', error);
      return { success: false, error: error.message };
    }
  }

  // Get payment methods for customer
  static async getPaymentMethods(customerId) {
    try {
      const paymentMethods = await stripe.paymentMethods.list({
        customer: customerId,
        type: 'card',
      });

      return {
        success: true,
        paymentMethods: paymentMethods.data
      };
    } catch (error) {
      logger.error('Failed to get payment methods:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }

  // Create customer
  static async createCustomer(email, name, metadata = {}) {
    try {
      const customer = await stripe.customers.create({
        email,
        name,
        metadata
      });

      logger.info(`Customer created: ${customer.id} for email: ${email}`);
      return {
        success: true,
        customer
      };
    } catch (error) {
      logger.error('Customer creation failed:', error);
      return {
        success: false,
        error: error.message
      };
    }
  }
}
