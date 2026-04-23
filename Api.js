// Api's to implement
const express=require('express');
const path=require('path');
const mongoose=require('mongoose');
const BookModel=require('./models/books');
require('dotenv').config({ path: path.resolve(__dirname, '.env') });

const app=express();
app.use(express.json());

const PORT=process.env.PORT || 3000;
const MONGO_URI=process.env.MONGO_URI;

mongoose.connect(MONGO_URI)
    .then(()=>{
        console.log('Connected to MongoDB');
    })
    .catch((err)=>{
        console.error('Error connecting to MongoDB',err);
    });

// route for creating a new book record.
app.post('/books', async (req, res) => {
    try {
        const newBook=await BookModel.create(req.body);
        res.status(201).json(newBook);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// route for fetching all book records (filters:?category=tech,?price=100).
app.get('/books', async (req, res) => {
    try {
        const filters=req.query;
        const books=await BookModel.find(filters);
        res.status(200).json(books);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// route for fetching a single book record by ID.
app.get('/books/:id', async (req, res) => {
    try {
        const book=await BookModel.findById(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// route for updating a book record by ID.
app.put('/books/:id', async (req, res) => {
    try {
        const book=await BookModel
            .findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json(book);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// route for deleting a book record by ID.
app.delete('/books/:id', async (req, res) => {
    try {
        const book=await BookModel.findByIdAndDelete(req.params.id);
        if (!book) {
            return res.status(404).json({ message: 'Book not found' });
        }
        res.status(200).json({ message: 'Book deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});  
