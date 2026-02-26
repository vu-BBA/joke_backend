const Joke = require('../models/Joke');

const getAllJokes = async (req, res) => {
    try {
        const jokes = await Joke.find().sort({ createdAt: -1 });
        res.status(200).json(jokes);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const getRandomJoke = async (req, res) => {
    try {
        const count = await Joke.countDocuments();
        if (count === 0) {
            return res.status(404).json({ message: 'No jokes found' });
        }
        const random = Math.floor(Math.random() * count);
        const joke = await Joke.findOne().skip(random);
        res.status(200).json(joke);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const createJoke = async (req, res) => {
    try {
        const { joke, author } = req.body;
        
        if (!joke || !author) {
            return res.status(400).json({ message: 'Joke and author are required' });
        }

        const newJoke = await Joke.create({ joke, author });
        res.status(201).json(newJoke);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const updateJoke = async (req, res) => {
    try {
        const { id } = req.params;
        const { joke, author } = req.body;

        const existingJoke = await Joke.findById(id);
        if (!existingJoke) {
            return res.status(404).json({ message: 'Joke not found' });
        }

        if (joke) existingJoke.joke = joke;
        if (author) existingJoke.author = author;

        const updatedJoke = await existingJoke.save();
        res.status(200).json(updatedJoke);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

const deleteJoke = async (req, res) => {
    try {
        const { id } = req.params;
        
        const deletedJoke = await Joke.findByIdAndDelete(id);
        
        if (!deletedJoke) {
            return res.status(404).json({ message: 'Joke not found' });
        }
        
        res.status(200).json({ message: 'Joke deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
};

module.exports = {
    getAllJokes,
    getRandomJoke,
    createJoke,
    updateJoke,
    deleteJoke
};
