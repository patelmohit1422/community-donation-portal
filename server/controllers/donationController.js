const mongoose = require('mongoose');
const Donation = require('../models/Donation');

function isValidIsoDate(value) {
  if (typeof value === 'string') {
    const match = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (match) {
      const year = Number(match[1]);
      const month = Number(match[2]);
      const day = Number(match[3]);
      const parsed = new Date(Date.UTC(year, month - 1, day));
      if (
        parsed.getUTCFullYear() === year &&
        parsed.getUTCMonth() === month - 1 &&
        parsed.getUTCDate() === day
      ) {
        return parsed;
      }
      return null;
    }
  }

  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function validateCreatePayload(body) {
  const donorName = typeof body?.donorName === 'string' ? body.donorName.trim() : '';
  const donationItem =
    typeof body?.donationItem === 'string' ? body.donationItem.trim() : '';
  const rawQuantity = body?.quantity;
  const quantity =
    rawQuantity === '' || rawQuantity === null || rawQuantity === undefined
      ? NaN
      : Number(rawQuantity);
  const parsedDate = body?.donationDate ? isValidIsoDate(body.donationDate) : null;

  const errors = [];

  if (!donorName) {
    errors.push('Donor name is required.');
  }
  if (!donationItem) {
    errors.push('Donation item is required.');
  }
  if (!Number.isFinite(quantity) || quantity <= 0) {
    errors.push('Quantity must be a valid number greater than zero.');
  }
  if (!parsedDate) {
    errors.push('A valid donation date is required.');
  }

  if (errors.length > 0) {
    return { error: errors.join(' ') };
  }

  return {
    data: {
      donorName,
      donationItem,
      quantity,
      donationDate: parsedDate,
      status: 'Pending',
    },
  };
}

// POST /api/donations
async function createDonation(req, res, next) {
  try {
    const { data, error } = validateCreatePayload(req.body);
    if (error) {
      return res.status(400).json({ message: error });
    }

    const donation = await Donation.create(data);
    return res.status(201).json(donation);
  } catch (err) {
    return next(err);
  }
}

// GET /api/donations
async function getDonations(req, res, next) {
  try {
    const donations = await Donation.find().sort({ createdAt: -1 });
    return res.status(200).json(donations);
  } catch (err) {
    return next(err);
  }
}

// PUT /api/donations/:id
async function updateDonationStatus(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid donation ID.' });
    }

    const requestedStatus = req.body?.status;
    if (requestedStatus !== 'Distributed') {
      return res.status(400).json({
        message: 'Only status updates to "Distributed" are allowed.',
      });
    }

    const donation = await Donation.findById(id);
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found.' });
    }

    if (donation.status !== 'Pending') {
      return res.status(409).json({
        message: 'Only Pending donations can be updated to Distributed.',
      });
    }

    donation.status = 'Distributed';
    const updated = await donation.save();
    return res.status(200).json(updated);
  } catch (err) {
    return next(err);
  }
}

// DELETE /api/donations/:id
async function deleteDonation(req, res, next) {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid donation ID.' });
    }

    const deleted = await Donation.findByIdAndDelete(id);
    if (!deleted) {
      return res.status(404).json({ message: 'Donation not found.' });
    }

    return res.status(200).json({
      message: 'Donation deleted successfully.',
      id: deleted._id,
    });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createDonation,
  getDonations,
  updateDonationStatus,
  deleteDonation,
  validateCreatePayload,
};
