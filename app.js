const express = require('express');
const app = express();

const books = [
    {
        id: 1,
        title: "Book1",
        author: "author1",
        year: 2000,
        available: true
    },
    {
        id: 2,
        title: "Book2",
        author: "author2",
        year: 2001,
        available: true
    },
    {
        id: 3,
        title: "Book3",
        author: "author3",
        year: 2002,
        available: false
    }
];

app.get('/books', (req, res) => {
    res.json(books);
});

app.get('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const book = books.find(b => b.id === id);

    if (book) {
        res.json(book);
    } else {
        res.status(404).send("Book not found");
    }
});

app.listen(5000, () => {
    console.log("Server started on port 5000");
});