const express = require('express');
const router = express.Router();

const { getRootRoute } = require('../controllers/rootController');

router.get('/', getRootRoute);

module.exports = router;