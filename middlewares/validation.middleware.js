function validateUserInput(req, res, next) {
    if (req.method === 'POST' || req.method === 'PUT') {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).send('Missing required fields: username and password');
        }
    }

    next();
}

function validateUserId(req, res, next) {
    const { userId } = req.params;

    if (!userId) {
        return res.status(400).send('User ID is required');
    }

    next();
}

module.exports = {
    validateUserInput,
    validateUserId,
};