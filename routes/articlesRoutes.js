const express = require('express');
const router = express.Router();

const {
    getArticles,
    postArticles,
    getArticleById,
    putArticleById,
    deleteArticleById,
} = require('../controllers/articlesController');

const {
    checkArticleAccess,
    validateArticleId,
} = require('../middlewares/access.middleware');

router.get('/', checkArticleAccess, getArticles);
router.post('/', checkArticleAccess, postArticles);

router.get('/:articleId', checkArticleAccess, validateArticleId, getArticleById);
router.put('/:articleId', checkArticleAccess, validateArticleId, putArticleById);
router.delete('/:articleId', checkArticleAccess, validateArticleId, deleteArticleById);

module.exports = router;