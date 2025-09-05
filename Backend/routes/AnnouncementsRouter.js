const express = require('express');
const router = express.Router();
const {
    getAllAnnouncements,
    createAnnouncement,
    getAnnouncementById,
    updateAnnouncement,
    deleteAnnouncement
} = require('../controllers/AnnouncementsController');

// GET /announcements - Get all announcements
router.get('/', getAllAnnouncements);

// POST /announcements - Create a new announcement
router.post('/', createAnnouncement);

// GET /announcements/:id - Get announcement by ID
router.get('/:id', getAnnouncementById);

// PUT /announcements/:id - Update announcement
router.put('/:id', updateAnnouncement);

// DELETE /announcements/:id - Delete announcement
router.delete('/:id', deleteAnnouncement);

module.exports = router;
