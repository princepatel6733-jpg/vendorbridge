const express = require("express");
const router = express.Router();

const Vendor = require("../models/Vendor");
const RFQ = require("../models/RFQ");
const Quotation = require("../models/Quotation");
const Approval = require("../models/Approval");
const Invoice = require("../models/Invoice");

router.get("/", async (req, res) => {
  try {
    const vendors =
      await Vendor.countDocuments();

    const rfqs =
      await RFQ.countDocuments();

    const quotations =
      await Quotation.countDocuments();

    const approvals =
      await Approval.countDocuments();

    const invoices =
      await Invoice.countDocuments();

    res.json({
      vendors,
      rfqs,
      quotations,
      approvals,
      invoices,
    });
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
});

module.exports = router;