const express = require('express');
const mongoose = require('mongoose');
const Book = require('./model/Book.js');

const app = express();

app.use(express.json());


mongoose.connect('mongodb://127.0.0.1:27017/bookstore')
    .then(() => {
        console.log("MongoDB Connected ...");
    })
    .catch(err => {
        console.log(err);
    });


app.post('/books', async (req, res) => {

    try {

        const book = new Book(req.body);

        await book.save();

        res.status(201).json({
            message: "Book Added Successfully",
            data: book
        });

    }
    catch (err) {
        res.status(400).json({
            message: err.message
        });
    }

});


app.get('/books', async (req, res) => {

    try {
        const books = await Book.find()
        res.json(books)
    }
    catch (err) {
        res.status(500).send(err.message)
    }

});

app.get('/books/:id', async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);
        if (!book) {
            return res.status(404).send("Book Not Found");
        }
        res.json(book);
    }
    catch (err) {
        res.status(400).send(err.message);
    }

});

app.put('/books/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!book) {
            return res.status(404).send("Book Not Found")
        }
        res.json({
            message: "Book Updated Successfully",
            data: book
        });
    }
    catch (err) {
        res.status(400).send(err.message)
    }
})

app.delete('/books/:id', async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).send("Book Not Found");
        }
        res.json({
            message: "Book Deleted Successfully"
        });
    }
    catch (err) {
        res.status(400).send(err.message);
    }
});

app.listen(3000, () => {
    console.log("Server Running on Port 3000");
});