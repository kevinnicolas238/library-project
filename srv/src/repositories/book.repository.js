const db = require('../config/db');

class BookRepository {
  async findAll() {
    const [rows] = await db.query(`
      SELECT 
        books.id,
        books.title,
        books.rating,
        books.total_pages,
        books.published_date,
        genres.genre,
        authors.name AS author_name,
        authors.surname AS author_surname,
        publishers.name AS publisher_name
      FROM books
      INNER JOIN genres ON books.genre_id = genres.id
      INNER JOIN authors ON books.author_id = authors.id
      INNER JOIN publishers ON books.publisher_id = publishers.id
      ORDER BY books.id DESC
    `);

    return rows;
  }

  async create(book) {
    const {
      title,
      rating,
      total_pages,
      published_date,
      genre_id,
      author_id,
      publisher_id
    } = book;

    const [result] = await db.query(`
      INSERT INTO books (
        title,
        rating,
        total_pages,
        published_date,
        genre_id,
        author_id,
        publisher_id
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `, [
      title,
      rating,
      total_pages,
      published_date,
      genre_id,
      author_id,
      publisher_id
    ]);

    return {
      id: result.insertId,
      ...book
    };
  }

  async delete(id) {
    const [result] = await db.query(
      'DELETE FROM books WHERE id = ?',
      [id]
    );

    return result.affectedRows > 0;
  }
}

module.exports = new BookRepository();