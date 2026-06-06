const express = require("express");
const router = express.Router();

const Invoice = require("../models/Invoice");

// GET ALL INVOICES
router.get("/", async (req, res) => {
  try {
    const invoices =
      await Invoice.find().sort({
        createdAt: -1,
      });

    res.json(invoices);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// CREATE INVOICE
router.post("/", async (req, res) => {
  try {
    const invoice =
      await Invoice.create(req.body);

    res.status(201).json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// UPDATE INVOICE
router.put("/:id", async (req, res) => {
  try {
    const invoice =
      await Invoice.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      invoice,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE INVOICE
router.delete("/:id", async (req, res) => {
  try {
    await Invoice.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Invoice Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;