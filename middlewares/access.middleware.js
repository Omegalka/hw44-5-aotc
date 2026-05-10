function checkArticleAccess(req, res, next) {
    const accessHeader = req.headers['x-access'];

    if (!accessHeader) {
        return res.status(403).send('You are banned');
    }

    next();
}

function validateArticleId(req, res, next) {
    const { articleId } = req.params;

    if (!articleId) {
        return res.status(400).send('ID is required. Please open Дія');
    }

    next();
}

module.exports = {
    checkArticleAccess,
    validateArticleId,
};