const mongoose = require("mongoose");

const VendorSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
  contactPerson: {
    type: String,
    required: true,
  },
  email: String,
  phone: String,
  gstNumber: String,
}, {
  timestamps: true,
});

module.exports = mongoose.model("Vendor", VendorSchema);