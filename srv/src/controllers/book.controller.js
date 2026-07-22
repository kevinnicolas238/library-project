const bookService = require('../services/book.service');

class BookController {
    async getAll(req, res, next) {
        try {
            const books = await bookService.getAllBooks();
            res.json(books);
        } catch (error) {
            next(error);
        }
    }

    async create(req, res, next) {
        try {
            const book = await bookService.createBook(req.body);
            res.status(201).json(book);
        } catch (error) {
            next(error);
        }
    }

    async delete(req, res, next) {
        try {
            await bookService.deleteBook(req.params.id);

            res.json({
                message: 'Book deleted successfully'
            });
        } catch (error) {
            next(error);
        }
    }
}

module.exports = new BookController();