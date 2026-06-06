const express = require("express");
const router = express.Router();

const Approval = require("../models/Approval");

// GET ALL APPROVALS
router.get("/", async (req, res) => {
  try {
    const approvals =
      await Approval.find().sort({
        createdAt: -1,
      });

    res.json(approvals);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// CREATE APPROVAL
router.post("/", async (req, res) => {
  try {
    const approval =
      await Approval.create(req.body);

    res.status(201).json({
      success: true,
      approval,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// DELETE APPROVAL
router.delete("/:id", async (req, res) => {
  try {
    await Approval.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Approval Deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

module.exports = router;