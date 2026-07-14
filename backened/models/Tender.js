const mongoose = require("mongoose");

const TenderSchema = new mongoose.Schema({
  tenderId: {
    type: String,
    unique: true,
    required: true
  },

  title: {
    type: String,
    required: true
  },

  department: String,

  organization: String,

  source: String, // GeM or Assam

  state: String,

  city: String,

  category: String,

  value: Number,

  emd: Number,

  publishDate: Date,

  closingDate: Date,

  description: String,

  tenderLink: String,

  pdfLink: String,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Tender", TenderSchema);
