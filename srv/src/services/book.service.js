const bookRepository = require('../repositories/book.repository');

class BookService {
    async getAllBooks() {
        return await bookRepository.findAll();
    }

    async createBook(bookData) {
        this.validateBook(bookData);

        return await bookRepository.create(bookData);
    }

    async deleteBook(id) {
        const deleted = await bookRepository.delete(id);

        if (!deleted) {
            const error = new Error('Book not found');
            error.status = 404;
            throw error;
        }

        return true;
    }

    validateBook(bookData) {
        const requiredFields = [
            'title',
            'rating',
            'total_pages',
            'published_date',
            'genre_id',
            'author_id',
            'publisher_id'
        ];

        for (const field of requiredFields) {
            if (!bookData[field]) {
                const error = new Error(`Field ${field} is required`);
                error.status = 400;
                throw error;
            }
        }

        if (bookData.rating < 1 || bookData.rating > 5) {
            const error = new Error('Rating must be between 1 and 5');
            error.status = 400;
            throw error;
        }
    }
}

module.exports = new BookService();