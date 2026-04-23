// create a schema for book model using mongoose.
const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        min:3,
    },
    author: {
        type: String,
        required: true,
    },
    price:{
        type: Number,
        required: true,
        min: 0
    },
    category:{
        type: String,
        enum: ['Fiction', 'Non-Fiction']
    },
    inStock:{
        type: Boolean,
        default: true
    }
},{
    timestamps: true
});

module.exports = mongoose.model('Book', BookSchema);

