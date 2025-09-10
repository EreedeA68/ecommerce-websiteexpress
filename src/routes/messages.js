import express from "express";
import { asyncHandler } from "../middleware/errorHandler.js";

import {
  conversation as Conversation,
  message as Message,
} from "../mongoose/schemas/message.js";
import { product as Product } from "../mongoose/schemas/products.js";

const router = express.Router();

// Get all messages for a conversation (between two users about a product)
router.get(
  "/messages/conversation",
  asyncHandler(async (req, res) => {
    const { userId, productId } = req.query;
    if (!userId || !productId)
      return res.status(400).json({ error: "userId and productId required" });
    const participants = [req.user._id, userId];
    const convo = await Conversation.getOrCreate(participants, productId);
    const messages = await Message.find({ conversation: convo._id })
      .sort({ createdAt: 1 })
      .populate("sender receiver");
    res.json({ conversationId: convo._id, messages });
  })
);

// Send a message (start or continue a conversation)
router.post(
  "/messages",
  asyncHandler(async (req, res) => {
    const { recipientId, productId, content } = req.body;
    if (!recipientId || !productId || !content)
      return res
        .status(400)
        .json({ error: "recipientId, productId, and content required" });
    const participants = [req.user._id, recipientId];
    const convo = await Conversation.getOrCreate(participants, productId);
    const msg = await Message.create({
      conversation: convo._id,
      sender: req.user._id,
      receiver: recipientId,
      content,
      product: productId,
    });
    res.json({ message: "Message sent", msg });
  })
);

export default router;
