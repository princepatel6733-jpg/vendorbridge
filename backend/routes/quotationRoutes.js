const express = require("express");
const router = express.Router();

const Quotation = require("../models/Quotation");

// GET ALL QUOTATIONS
router.get("/", async (req, res) => {
  try {
    const quotations =
      await Quotation.find().sort({
        createdAt: -1,
      });

    res.json(quotations);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// CREATE QUOTATION
router.post("/", async (req, res) => {
  try {
    const quotation =
      await Quotation.create(req.body);

    res.status(201).json({
      success: true,
      quotation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// UPDATE QUOTATION
router.put("/:id", async (req, res) => {
  try {
    const quotation =
      await Quotation.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      quotation,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE QUOTATION
router.delete("/:id", async (req, res) => {
  try {
    await Quotation.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message:
        "Quotation Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;