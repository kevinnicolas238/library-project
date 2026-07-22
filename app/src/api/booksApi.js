const API_URL = 'http://localhost:3000/api/books';

export async function getBooks() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error('Error loading books');
    }

    return await response.json();
}

export async function createBook(book) {
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(book)
    });

    if (!response.ok) {
        throw new Error('Error creating book');
    }

    return await response.json();
}

export async function deleteBook(id) {
    const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
    });

    if (!response.ok) {
        throw new Error('Error deleting book');
    }

    return await response.json();
}