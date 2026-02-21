const express = require("express");
const Exchange = require("../models/Exchange");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/:id", authMiddleware, async (req, res) => {
  try {
    const exchange = await Exchange.findById(req.params.id)
      .populate("requestId")
      .populate("requesterId", "name rating skills location credits")
      .populate("helperId", "name rating skills location credits");

    if (!exchange) {
      return res.status(404).json({ message: "Exchange not found" });
    }

    return res.json(exchange);
  } catch (error) {
    return res.status(500).json({ message: "Failed to load exchange" });
  }
});

module.exports = router;
