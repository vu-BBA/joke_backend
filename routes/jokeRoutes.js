const express = require('express');
const router = express.Router();
const {
    getAllJokes,
    getRandomJoke,
    createJoke,
    updateJoke,
    deleteJoke
} = require('../controllers/jokeController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.get('/', getAllJokes);
router.get('/random', getRandomJoke);
router.post('/', createJoke);
router.put('/:id', updateJoke);
router.delete('/:id', protect, admin, deleteJoke);

module.exports = router;
