const mongoose = require("mongoose");

const ApprovalSchema = new mongoose.Schema(
  {
    rfqNumber: {
      type: String,
      required: true,
    },

    quotationId: {
      type: String,
      required: true,
    },

    vendorName: {
      type: String,
      required: true,
    },

    amount: {
      type: Number,
      required: true,
    },

    decision: {
      type: String,
      enum: ["Approved", "Rejected"],
      required: true,
    },

    approvedBy: {
      type: String,
      default: "Admin",
    },

    remarks: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Approval",
  ApprovalSchema
);