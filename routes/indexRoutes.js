const express = require('express');
const router = express.Router();

const { getRootRoute } = require('../controllers/indexСontroller');

router.get('/', getRootRoute);

module.exports = router;