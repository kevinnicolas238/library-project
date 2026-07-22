USE library_db;

INSERT INTO genres (genre) VALUES
('Fiction'),
('Fantasy'),
('Science'),
('History');

INSERT INTO authors (name, surname) VALUES
('Gabriel', 'Garcia'),
('Isabel', 'Allende'),
('Julio', 'Cortazar');

INSERT INTO publishers (name) VALUES
('Planeta'),
('Norma'),
('Penguin');

INSERT INTO books (
    title,
    rating,
    total_pages,
    published_date,
    genre_id,
    author_id,
    publisher_id
) VALUES
('Cien Anios', 5, 350, '1967-05-30', 1, 1, 1),
('La Casa', 4, 280, '1982-01-01', 2, 2, 2),
('Rayuela', 5, 400, '1963-06-28', 1, 3, 3);