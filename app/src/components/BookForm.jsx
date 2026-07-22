import { useState } from 'react';

function BookForm({ onCreateBook }) {
    const [form, setForm] = useState({
        title: '',
        rating: '',
        total_pages: '',
        published_date: '',
        genre_id: '',
        author_id: '',
        publisher_id: ''
    });

    function handleChange(event) {
        const { name, value } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    function handleSubmit(event) {
        event.preventDefault();

        onCreateBook({
            title: form.title,
            rating: Number(form.rating),
            total_pages: Number(form.total_pages),
            published_date: form.published_date,
            genre_id: Number(form.genre_id),
            author_id: Number(form.author_id),
            publisher_id: Number(form.publisher_id)
        });

        setForm({
            title: '',
            rating: '',
            total_pages: '',
            published_date: '',
            genre_id: '',
            author_id: '',
            publisher_id: ''
        });
    }

    return (
        <form className="book-form" onSubmit={handleSubmit}>
            <h2>Add Book</h2>

            <input
                name="title"
                placeholder="Title"
                value={form.title}
                onChange={handleChange}
            />

            <input
                name="rating"
                placeholder="Rating 1-5"
                type="number"
                value={form.rating}
                onChange={handleChange}
            />

            <input
                name="total_pages"
                placeholder="Total pages"
                type="number"
                value={form.total_pages}
                onChange={handleChange}
            />

            <input
                name="published_date"
                type="date"
                value={form.published_date}
                onChange={handleChange}
            />

            <input
                name="genre_id"
                placeholder="Genre ID"
                type="number"
                value={form.genre_id}
                onChange={handleChange}
            />

            <input
                name="author_id"
                placeholder="Author ID"
                type="number"
                value={form.author_id}
                onChange={handleChange}
            />

            <input
                name="publisher_id"
                placeholder="Publisher ID"
                type="number"
                value={form.publisher_id}
                onChange={handleChange}
            />

            <button type="submit">Create Book</button>
        </form>
    );
}

export default BookForm;