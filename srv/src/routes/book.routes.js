const express = require('express');
const bookController = require('../controllers/book.controller');

const router = express.Router();

router.get('/', bookController.getAll);
router.post('/', bookController.create);
router.delete('/:id', bookController.delete);

module.exports = router;