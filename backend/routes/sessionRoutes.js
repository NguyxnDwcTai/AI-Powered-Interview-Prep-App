const express = require("express");
const { createSession, getSessionbyId, getMySessions, deleteSession } = require('../controllers/sessionController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/create', protect, createSession);
router.get('/my-sessions', protect, getMySessions);
router.get('/:id', protect, getSessionbyId);
router.delete('/:id', protect, deleteSession);

module.exports = router;
