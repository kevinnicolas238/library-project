function BookList({ books, onDeleteBook }) {
    return (
        <section className="book-list">
            <h2>Books</h2>

            {books.length === 0 && <p>No books found.</p>}

            <div>
                {books.map((book) => (
                    <article className="book-card" key={book.id}>
                        <h3>{book.title}</h3>

                        <p>
                            <strong>Author:</strong> {book.author_name} {book.author_surname}
                        </p>

                        <p>
                            <strong>Genre:</strong> {book.genre}
                        </p>

                        <p>
                            <strong>Publisher:</strong> {book.publisher_name}
                        </p>

                        <p>
                            <strong>Rating:</strong> {book.rating}
                        </p>

                        <p>
                            <strong>Pages:</strong> {book.total_pages}
                        </p>

                        <button onClick={() => onDeleteBook(book.id)}>
                            Delete
                        </button>
                    </article>
                ))}
            </div>
        </section>
    );
}

export default BookList;