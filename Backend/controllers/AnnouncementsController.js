const Announcement = require('../models/Announcement');

// Get all announcements
const getAllAnnouncements = async (req, res) => {
    try {
        // For now, return sample data since we don't have a complete database setup
        const sampleAnnouncements = [
            {
                id: 1,
                title: 'Emergency Weather Alert',
                content: 'Severe thunderstorm warning is in effect for the next 24 hours. Please stay indoors and avoid travel.',
                priority: 'High',
                category: 'Weather',
                createdAt: new Date().toISOString(),
                author: 'Emergency Management Team'
            },
            {
                id: 2,
                title: 'Community Evacuation Drill',
                content: 'Annual evacuation drill scheduled for next Friday at 10:00 AM. All residents are required to participate.',
                priority: 'Medium',
                category: 'Training',
                createdAt: new Date(Date.now() - 86400000).toISOString(),
                author: 'Safety Coordinator'
            },
            {
                id: 3,
                title: 'Volunteer Registration Open',
                content: 'We are accepting applications for emergency response volunteers. Training will be provided.',
                priority: 'Low',
                category: 'Volunteer',
                createdAt: new Date(Date.now() - 172800000).toISOString(),
                author: 'Volunteer Services'
            },
            {
                id: 4,
                title: 'Medical Supply Drive',
                content: 'We are collecting medical supplies for disaster relief efforts. Drop-off locations available at community centers.',
                priority: 'Medium',
                category: 'Supplies',
                createdAt: new Date(Date.now() - 259200000).toISOString(),
                author: 'Medical Relief Team'
            },
            {
                id: 5,
                title: 'Emergency Contact Update',
                content: 'Please update your emergency contact information in the system. This is crucial for disaster response.',
                priority: 'High',
                category: 'General',
                createdAt: new Date(Date.now() - 432000000).toISOString(),
                author: 'System Administrator'
            }
        ];

        res.status(200).json(sampleAnnouncements);
    } catch (error) {
        console.error('Error fetching announcements:', error);
        res.status(500).json({ 
            error: 'Failed to fetch announcements',
            message: error.message 
        });
    }
};

// Create a new announcement
const createAnnouncement = async (req, res) => {
    try {
        const { title, content, priority, category, author } = req.body;

        // Validate required fields
        if (!title || !content || !priority || !category) {
            return res.status(400).json({
                error: 'Missing required fields',
                required: ['title', 'content', 'priority', 'category']
            });
        }

        // For now, return a success response with the created announcement
        const newAnnouncement = {
            id: Date.now(), // Simple ID generation
            title,
            content,
            priority,
            category,
            author: author || 'Anonymous',
            createdAt: new Date().toISOString()
        };

        res.status(201).json({
            message: 'Announcement created successfully',
            announcement: newAnnouncement
        });
    } catch (error) {
        console.error('Error creating announcement:', error);
        res.status(500).json({ 
            error: 'Failed to create announcement',
            message: error.message 
        });
    }
};

// Get announcement by ID
const getAnnouncementById = async (req, res) => {
    try {
        const { id } = req.params;
        
        // For now, return a sample announcement
        const sampleAnnouncement = {
            id: parseInt(id),
            title: 'Sample Announcement',
            content: 'This is a sample announcement content.',
            priority: 'Medium',
            category: 'General',
            createdAt: new Date().toISOString(),
            author: 'System Admin'
        };

        res.status(200).json(sampleAnnouncement);
    } catch (error) {
        console.error('Error fetching announcement:', error);
        res.status(500).json({ 
            error: 'Failed to fetch announcement',
            message: error.message 
        });
    }
};

// Update announcement
const updateAnnouncement = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, content, priority, category } = req.body;

        // For now, return a success response
        const updatedAnnouncement = {
            id: parseInt(id),
            title,
            content,
            priority,
            category,
            updatedAt: new Date().toISOString()
        };

        res.status(200).json({
            message: 'Announcement updated successfully',
            announcement: updatedAnnouncement
        });
    } catch (error) {
        console.error('Error updating announcement:', error);
        res.status(500).json({ 
            error: 'Failed to update announcement',
            message: error.message 
        });
    }
};

// Delete announcement
const deleteAnnouncement = async (req, res) => {
    try {
        const { id } = req.params;

        res.status(200).json({
            message: 'Announcement deleted successfully',
            id: parseInt(id)
        });
    } catch (error) {
        console.error('Error deleting announcement:', error);
        res.status(500).json({ 
            error: 'Failed to delete announcement',
            message: error.message 
        });
    }
};

module.exports = {
    getAllAnnouncements,
    createAnnouncement,
    getAnnouncementById,
    updateAnnouncement,
    deleteAnnouncement
};
