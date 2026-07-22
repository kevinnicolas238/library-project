import { useEffect, useState } from 'react';
import { getBooks, createBook, deleteBook } from '../api/booksApi';
import BookList from '../components/BookList';
import BookForm from '../components/BookForm';

function LibraryPage() {
    const [books, setBooks] = useState([]);
    const [error, setError] = useState('');

    async function loadBooks() {
        try {
            const data = await getBooks();
            setBooks(data);
        } catch (error) {
            setError(error.message);
        }
    }

    async function handleCreateBook(book) {
        try {
            await createBook(book);
            await loadBooks();
        } catch (error) {
            setError(error.message);
        }
    }

    async function handleDeleteBook(id) {
        try {
            await deleteBook(id);
            await loadBooks();
        } catch (error) {
            setError(error.message);
        }
    }

    useEffect(() => {
        loadBooks();
    }, []);

    return (
        <main className="container">
            <h1>Library Management</h1>

            {error && <p>{error}</p>}

            <BookForm onCreateBook={handleCreateBook} />

            <BookList books={books} onDeleteBook={handleDeleteBook} />
        </main>
    );
}

export default LibraryPage;