const mongoose = require('mongoose');

const donationSchema = new mongoose.Schema(
  {
    donorName: {
      type: String,
      required: [true, 'Donor name is required.'],
      trim: true,
      maxlength: [120, 'Donor name cannot exceed 120 characters.'],
    },
    donationItem: {
      type: String,
      required: [true, 'Donation item is required.'],
      trim: true,
      maxlength: [160, 'Donation item cannot exceed 160 characters.'],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required.'],
      min: [1, 'Quantity must be greater than zero.'],
      validate: {
        validator: Number.isFinite,
        message: 'Quantity must be a valid finite number.',
      },
    },
    donationDate: {
      type: Date,
      required: [true, 'Donation date is required.'],
    },
    status: {
      type: String,
      enum: {
        values: ['Pending', 'Distributed'],
        message: 'Status must be either Pending or Distributed.',
      },
      default: 'Pending',
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Donation', donationSchema);
