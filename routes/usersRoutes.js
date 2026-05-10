const express = require('express');
const router = express.Router();

const {
    getUsers,
    postUsers,
    getUserById,
    putUserById,
    deleteUserById,
} = require('../controllers/usersController');

const basicAuth = require('../middlewares/auth.middleware');

const {
    validateUserInput,
    validateUserId,
} = require('../middlewares/validation.middleware');

router.get('/', basicAuth, getUsers);
router.post('/', basicAuth, validateUserInput, postUsers);

router.get('/:userId', basicAuth, validateUserId, getUserById);
router.put('/:userId', basicAuth, validateUserId, validateUserInput, putUserById);
router.delete('/:userId', basicAuth, validateUserId, deleteUserById);

module.exports = router;