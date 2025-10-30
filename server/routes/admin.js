const express = require('express');
const router = express.Router();
const User = require('../models/user.model');
const { authenticateToken, isAdmin } = require('../middleware/auth.middleware');

// Get all users (admin only)
router.get('/users', authenticateToken, isAdmin, async (req, res) => {
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update user privileges (admin only)
router.put('/users/:userId/privileges', authenticateToken, isAdmin, async (req, res) => {
    try {
        const { userId } = req.params;
        const { privileges } = req.body;

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        await user.updatePrivileges(privileges);
        res.json({ message: 'User privileges updated successfully', user });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Get available privileges (admin only)
router.get('/privileges', authenticateToken, isAdmin, async (req, res) => {
    try {
        const defaultPrivileges = [
            { name: 'read_posts', description: 'Can read posts', isEnabled: false },
            { name: 'create_posts', description: 'Can create posts', isEnabled: false },
            { name: 'edit_posts', description: 'Can edit posts', isEnabled: false },
            { name: 'delete_posts', description: 'Can delete posts', isEnabled: false },
            { name: 'manage_comments', description: 'Can manage comments', isEnabled: false }
        ];
        
        res.json(defaultPrivileges);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;