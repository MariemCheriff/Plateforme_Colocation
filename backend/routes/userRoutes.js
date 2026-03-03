const express = require("express");
const { loginUser, registerUser, updateUserPreferences, updateUserProfile, getFilteredUsers, addMatch, addHomeDetails} = require("../controllers/userController.js");
const asyncHandler = require("express-async-handler");
const { protect } = require('../middlewares/authMiddleware');
const router = express.Router();
const User = require('../models/users');
const Message = require('../models/Message');
const multer = require('multer');
const path = require('path');
const upload = multer({ dest: path.join(__dirname, '../../backend/uploads') });
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');



router.post('/login', loginUser);
router.post('/signup', registerUser);
router.post('/profile', protect, updateUserProfile);

router.put('/preferences', protect, upload.single('pfp1'), updateUserPreferences);



router.get('/user', protect, asyncHandler(async (req, res) => {
    const { userId } = req.query;
    try {
        const user = await User.findOne({ userId }).select('-password');
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ message: 'User not found' });
        }
    } catch (error) {
        console.error("Error fetching user data: ", error);
        res.status(500).json({ message: 'Error fetching user', error: error.message });
    }
}));

router.put('/user', protect, asyncHandler(async (req, res) => {
    const userId = req.user.userId;  
    const update = req.body;

    try {
        const updatedUser = await User.findByIdAndUpdate(userId, update, { new: true });
        res.json(updatedUser);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating user' });
    }
}));



router.get('/filtered-users', protect, asyncHandler(async (req, res) => {
    const loggedInUserId = req.user.userId;
    const filters = req.query;

    try {
        const users = await getFilteredUsers(filters, loggedInUserId);
        res.json(users);
    } catch (error) {
        console.error("Error fetching filtered users:", error);
        res.status(500).json({ message: 'Failed to fetch filtered users', error: error.message });
    }
}));


router.put('/update-password', protect, asyncHandler(async (req, res) => {
    const userId = req.user._id;
    const { password } = req.body;
    
    if (!password) {
      return res.status(400).json({ message: 'Password is required' });
    }
  
    try {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);
      
      await User.findByIdAndUpdate(userId, { password: hashedPassword });
      res.status(200).json({ message: 'Password updated successfully' });
    } catch (error) {
      console.error('Failed to update password:', error);
      res.status(500).json({ message: 'Failed to update password', error: error.message });
    }
  }));

router.put('/addmatch', protect, addMatch);


router.get('/users', protect, asyncHandler(async (req, res) => {
    try {
        const userIds = req.query.userIds ? JSON.parse(req.query.userIds) : [];
        const users = await User.find({
            'userId': { $in: userIds }
        }).select('-password');  

        if (users.length > 0) {
            res.json(users);
        } else {
            res.status(404).json({ message: 'No users found' });
        }
    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({ message: 'Error fetching users' });
    }
}));


router.get('/matched-users', protect, asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);
    if (!user) {
        return res.status(404).json({ message: "User not found" });
    }

    // Find all users where there is a mutual match
    const matchedUsers = await User.find({
        userId: { $in: user.matches },
        matches: user.userId // Ensuring mutual matches
    }).select('-password');

    res.json(matchedUsers);
}));



router.get('/messages', protect, asyncHandler(async (req, res) => {
    const { userId, correspondingUserId } = req.query;

    const messages = await Message.find({
        $or: [
            { from_id: userId, to_id: correspondingUserId },
            { from_id: correspondingUserId, to_id: userId }
        ]
    }).sort({ timestamp: 1 });

    res.json(messages);
}));

router.post('/message', protect, async (req, res) => {
    const { from_id, to_id, message } = req.body;

    try {
        const newMessage = new Message({
            from_id,
            to_id,
            message
        });

        const savedMessage = await newMessage.save();
        res.status(201).json(savedMessage);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Failed to send message', error: error.message });
    }
});

router.get('/user/:userId/house-details', protect, asyncHandler(async (req, res) => {
    const { userId } = req.params;
    try {
        const user = await User.findOne({ userId: userId });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json(user.homeDetails);
    } catch (error) {
        console.error("Error fetching house details: ", error);
        res.status(500).json({ message: 'Failed to fetch house details', error: error.message });
    }
}));

router.post('/add-home', protect, upload.single('homepic1'), addHomeDetails);

router.post('/send-email', async (req, res) => {
    const { firstName, lastName, email, message } = req.body;
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: 'testmailbinomi@gmail.com', // your email
        pass: 'zoha tama etcl havb' // app-specific password or allowed less secure apps
      }
    });
  
    const mailOptions = {
      from: 'testmailbinomi@gmail.com', // should match 'user' above
      to: 'hachichamohamed20@gmail.com',
      subject: `New Contact from ${firstName} ${lastName}`,
      text: `Nom: ${firstName}\nPrenom: ${lastName}\nEmail: ${email}\nMessage: ${message}`
    };
  
    try {
      await transporter.sendMail(mailOptions);
      res.status(200).send('Email sent successfully');
    } catch (error) {
      console.error('Failed to send email:', error);
      res.status(500).send('Failed to send email');
    }
});


module.exports = router;

