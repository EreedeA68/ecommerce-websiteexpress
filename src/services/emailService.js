import nodemailer from 'nodemailer';
import { config } from '../../config.js';
import logger from '../utils/logger.js';

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: config.email.host,
      port: config.email.port,
      secure: config.email.port === 465,
      auth: {
        user: config.email.user,
        pass: config.email.pass,
      },
    });
  }

  async sendEmail(to, subject, html, text = '') {
    try {
      const mailOptions = {
        from: `"EthioMarket" <${config.email.user}>`,
        to,
        subject,
        text,
        html,
      };

      const result = await this.transporter.sendMail(mailOptions);
      logger.info(`Email sent successfully to ${to}: ${result.messageId}`);
      return { success: true, messageId: result.messageId };
    } catch (error) {
      logger.error('Email sending failed:', error);
      return { success: false, error: error.message };
    }
  }

  async sendWelcomeEmail(user) {
    const subject = 'Welcome to EthioMarket!';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Welcome to EthioMarket!</h2>
        <p>Hello ${user.nickname || user.username},</p>
        <p>Thank you for joining Ethiopia's premier marketplace! We're excited to have you as part of our community.</p>
        <p>You can now:</p>
        <ul>
          <li>Browse and search thousands of products</li>
          <li>Contact sellers directly</li>
          <li>Create your own listings</li>
          <li>Become a verified seller</li>
        </ul>
        <p>If you have any questions, feel free to contact us.</p>
        <p>Best regards,<br>The EthioMarket Team</p>
      </div>
    `;

    return this.sendEmail(user.email || user.username, subject, html);
  }

  async sendMessageNotificationEmail(recipient, sender, product, message) {
    const subject = `New Message About ${product.title}`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">New Message Received</h2>
        <p>Hello ${recipient.nickname || recipient.username},</p>
        <p>You have received a new message about your listing: <strong>${product.title}</strong></p>
        
        <h3>Message Details:</h3>
        <p><strong>From:</strong> ${sender.nickname || sender.username}</p>
        <p><strong>Message:</strong> ${message.content}</p>
        <p><strong>Product:</strong> ${product.title}</p>
        <p><strong>Price:</strong> ETB ${product.price?.toLocaleString()}</p>
        
        <p>Please log in to your dashboard to respond to this message.</p>
        <p>Best regards,<br>The EthioMarket Team</p>
      </div>
    `;
    return this.sendEmail(recipient.email || recipient.username, subject, html);
  }

  async sendSubscriptionConfirmationEmail(user, subscription) {
    const subject = `Subscription Confirmed - ${subscription.plan} Plan`;
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Subscription Confirmed!</h2>
        <p>Hello ${user.nickname || user.username},</p>
        <p>Your ${subscription.plan} subscription has been successfully activated!</p>
        
        <h3>Subscription Details:</h3>
        <p><strong>Plan:</strong> ${subscription.plan}</p>
        <p><strong>Start Date:</strong> ${new Date(subscription.startDate).toLocaleDateString()}</p>
        <p><strong>End Date:</strong> ${new Date(subscription.endDate).toLocaleDateString()}</p>
        <p><strong>Max Listings:</strong> ${subscription.maxListings === -1 ? 'Unlimited' : subscription.maxListings}</p>
        
        <p>You can now create listings and access all premium features!</p>
        <p>Best regards,<br>The EthioMarket Team</p>
      </div>
    `;
    return this.sendEmail(user.email || user.username, subject, html);
  }

  async sendPasswordResetEmail(user, resetToken) {
    const resetUrl = `${config.corsOrigin}/reset-password?token=${resetToken}`;
    const subject = 'Password Reset Request';
    const html = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #333;">Password Reset Request</h2>
        <p>Hello ${user.nickname || user.username},</p>
        <p>You have requested to reset your password. Click the button below to reset it:</p>
        <p><a href="${resetUrl}" style="background-color: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Reset Password</a></p>
        <p>If you didn't request this, please ignore this email.</p>
        <p>Best regards,<br>The EthioMarket Team</p>
      </div>
    `;
    return this.sendEmail(user.email || user.username, subject, html);
  }
}

export default new EmailService();