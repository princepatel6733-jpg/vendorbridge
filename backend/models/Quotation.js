const mongoose = require("mongoose");

const QuotationSchema = new mongoose.Schema(
  {
    quotationNumber: {
      type: String,
      required: true,
      unique: true,
    },

    rfqNumber: {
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

    deliveryDays: {
      type: Number,
      required: true,
    },

    remarks: {
      type: String,
    },

    status: {
      type: String,
      enum: [
        "Pending",
        "Approved",
        "Rejected",
      ],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Quotation",
  QuotationSchema
);