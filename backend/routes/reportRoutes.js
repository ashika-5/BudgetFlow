const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const { getSummary, getMonthly } = require('../controllers/reportController');
router.get('/summary', auth, getSummary);
router.get('/monthly', auth, getMonthly);
module.exports = router;
