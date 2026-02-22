const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 5000;
const JOKES_FILE = path.join(__dirname, 'jokes.json');

app.use(cors());
app.use(express.json());

const readJokes = () => {
    try {
        const data = fs.readFileSync(JOKES_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return [];
    }
};

const writeJokes = (jokes) => {
    fs.writeFileSync(JOKES_FILE, JSON.stringify(jokes, null, 2));
};

app.get('/api/jokes', (req, res) => {
    try {
        const jokes = readJokes();
        res.json(jokes);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch jokes' });
    }
});

app.get('/api/jokes/random', (req, res) => {
    try {
        const jokes = readJokes();
        if (jokes.length === 0) {
            return res.status(404).json({ error: 'No jokes found' });
        }
        const randomIndex = Math.floor(Math.random() * jokes.length);
        res.json(jokes[randomIndex]);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch random joke' });
    }
});

app.post('/api/jokes', (req, res) => {
    try {
        const { joke, author } = req.body;
        
        if (!joke || !author) {
            return res.status(400).json({ error: 'Joke and author are required' });
        }

        const jokes = readJokes();
        const newId = jokes.length > 0 ? Math.max(...jokes.map(j => j.id)) + 1 : 1;
        const today = new Date().toISOString().split('T')[0];

        const newJoke = {
            id: newId,
            joke,
            author,
            date: today
        };

        jokes.push(newJoke);
        writeJokes(jokes);

        res.status(201).json(newJoke);
    } catch (error) {
        res.status(500).json({ error: 'Failed to save joke' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
