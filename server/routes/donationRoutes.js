const express = require('express');
const mongoose = require('mongoose');
const {
  createDonation,
  getDonations,
  updateDonationStatus,
  deleteDonation,
} = require('../controllers/donationController');

const router = express.Router();

function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({
      message:
        'Database is currently unavailable. Please verify MongoDB Atlas connectivity and try again.',
    });
  }
  return next();
}

router.use(requireDatabase);

router.post('/', createDonation);
router.get('/', getDonations);
router.put('/:id', updateDonationStatus);
router.delete('/:id', deleteDonation);

module.exports = router;
