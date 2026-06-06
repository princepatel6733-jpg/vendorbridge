const mongoose = require("mongoose");

const InvoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },

    rfqNumber: {
      type: String,
      required: true,
    },

    quotationNumber: {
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

    invoiceDate: {
      type: Date,
      default: Date.now,
    },

    dueDate: {
      type: Date,
      required: true,
    },

    paymentStatus: {
      type: String,
      enum: [
        "Pending",
        "Paid",
        "Overdue",
      ],
      default: "Pending",
    },

    remarks: {
      type: String,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Invoice",
  InvoiceSchema
);