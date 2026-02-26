const mongoose = require('mongoose');

const jokeSchema = new mongoose.Schema({
    joke: {
        type: String,
        required: [true, 'Joke text is required'],
        trim: true
    },
    author: {
        type: String,
        required: [true, 'Author is required'],
        trim: true
    },
    date: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Joke', jokeSchema);
