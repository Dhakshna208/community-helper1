const express = require("express");
const Message = require("../models/Message");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authMiddleware, async (req, res) => {
  try {
    const { exchangeId, text } = req.body;
    if (!exchangeId || !text) {
      return res.status(400).json({ message: "Exchange ID and text are required" });
    }

    const message = await Message.create({
      exchangeId,
      text,
      senderId: req.user.id
    });

    const populatedMessage = await message.populate("senderId", "name");
    const io = req.app.get("io");
    io.to(exchangeId).emit("receive_message", populatedMessage);

    return res.status(201).json(populatedMessage);
  } catch (error) {
    return res.status(500).json({ message: "Failed to send message" });
  }
});

router.get("/:exchangeId", authMiddleware, async (req, res) => {
  try {
    const messages = await Message.find({ exchangeId: req.params.exchangeId })
      .populate("senderId", "name")
      .sort({ timestamp: 1 });
    return res.json(messages);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load messages" });
  }
});

module.exports = router;
