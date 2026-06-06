const express = require("express");
const router = express.Router();

const Vendor = require("../models/Vendor");

// GET ALL VENDORS
router.get("/", async (req, res) => {
  try {
    const vendors = await Vendor.find().sort({
      createdAt: -1,
    });

    res.json(vendors);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// GET SINGLE VENDOR
router.get("/:id", async (req, res) => {
  try {
    const vendor = await Vendor.findById(
      req.params.id
    );

    if (!vendor) {
      return res.status(404).json({
        success: false,
        message: "Vendor not found",
      });
    }

    res.json(vendor);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// CREATE VENDOR
router.post("/", async (req, res) => {
  try {
    const vendor = await Vendor.create(
      req.body
    );

    res.status(201).json({
      success: true,
      vendor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// UPDATE VENDOR
router.put("/:id", async (req, res) => {
  try {
    const vendor =
      await Vendor.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );

    res.json({
      success: true,
      vendor,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE VENDOR
router.delete("/:id", async (req, res) => {
  try {
    await Vendor.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Vendor Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;