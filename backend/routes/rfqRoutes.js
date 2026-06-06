const express = require("express");
const router = express.Router();

const RFQ = require("../models/RFQ");

// GET ALL RFQs
router.get("/", async (req, res) => {
  try {
    const rfqs = await RFQ.find().sort({
      createdAt: -1,
    });

    res.json(rfqs);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// CREATE RFQ
router.post("/", async (req, res) => {
  try {
    const rfq = await RFQ.create(
      req.body
    );

    res.status(201).json({
      success: true,
      rfq,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// UPDATE RFQ
router.put("/:id", async (req, res) => {
  try {
    const rfq =
      await RFQ.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      rfq,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE RFQ
router.delete("/:id", async (req, res) => {
  try {
    await RFQ.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "RFQ Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;