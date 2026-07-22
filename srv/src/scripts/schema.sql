CREATE DATABASE IF NOT EXISTS library_db;

USE library_db;

CREATE TABLE IF NOT EXISTS genres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    genre VARCHAR(20) NOT NULL
);

CREATE TABLE IF NOT EXISTS authors (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    surname VARCHAR(50) NOT NULL
);

CREATE TABLE IF NOT EXISTS publishers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL
);

CREATE TABLE IF NOT EXISTS books (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(50) NOT NULL,
    rating INT NOT NULL,
    total_pages INT NOT NULL,
    published_date DATE NOT NULL,
    genre_id INT NOT NULL,
    author_id INT NOT NULL,
    publisher_id INT NOT NULL,

    CONSTRAINT fk_books_genre
        FOREIGN KEY (genre_id) REFERENCES genres(id),

    CONSTRAINT fk_books_author
        FOREIGN KEY (author_id) REFERENCES authors(id),

    CONSTRAINT fk_books_publisher
        FOREIGN KEY (publisher_id) REFERENCES publishers(id)
);