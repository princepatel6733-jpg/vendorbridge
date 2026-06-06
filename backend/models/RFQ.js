const mongoose = require("mongoose");

const RFQSchema = new mongoose.Schema(
  {
    rfqNumber: {
      type: String,
      required: true,
      unique: true,
    },

    title: {
      type: String,
      required: true,
    },

    description: {
      type: String,
    },

    vendorName: {
      type: String,
      required: true,
    },

    quantity: {
      type: Number,
      required: true,
    },

    budget: {
      type: Number,
      required: true,
    },

    deadline: {
      type: Date,
      required: true,
    },

    status: {
      type: String,
      enum: [
        "Draft",
        "Sent",
        "Received",
        "Approved",
        "Rejected",
      ],
      default: "Draft",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "RFQ",
  RFQSchema
);