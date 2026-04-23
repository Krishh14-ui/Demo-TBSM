const express=require('express');
const mongoose=require('mongoose');
const Student=require('./models/Student');
require('dotenv').config();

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

// route for creating one new student record.
app.post('/students', async (req, res) => {
    try {
        const newStudent=await Student.create(req.body);
        res.status(201).json(newStudent);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

//route for fetching all student records.
app.get('/students', async (req, res) => {
    try {
        const students=await Student.find();
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// route for fetching a single student record by ID.
app.get('/students/:id', async (req, res) => {
    try {
        const student=await Student.findById(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});
// route for deleteing a student record by ID.
app.delete('/students/:id', async (req, res) => {
    try {
        const student=await Student.findByIdAndDelete(req.params.id);
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json({ message: 'Student deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// route for updating a student record by ID.
app.put('/students/:id', async (req, res) => {
    try {
        const student=await Student.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!student) {
            return res.status(404).json({ message: 'Student not found' });
        }
        res.status(200).json(student);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
});  
