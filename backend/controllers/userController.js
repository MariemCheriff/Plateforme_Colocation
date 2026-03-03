const asyncHandler = require("express-async-handler");
const bcrypt = require("bcryptjs");
const User = require("../models/users");
const jwt = require('jsonwebtoken');
const {v4: uuidv4}=require('uuid');
const multer = require('multer');
const upload = multer({ dest: 'uploads/' }); 


const registerUser = asyncHandler(async (req, res) => {
    const {email, password} = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }
    const generatedUserId=uuidv4()
    const user = await User.create({
        userId: generatedUserId,
        email,
        password,
    });

    const savedUser = await user.save();

    const token = jwt.sign({ id: savedUser._id }, process.env.JWT_SECRET, { expiresIn: '30d' });

    res.status(201).json({
        userId: user.userId,
        email: user.email,
        token: token,
  });
});


const updateUserPreferences = asyncHandler(async (req, res) => {
    
    let updates = {
        name: req.body.name,
        lastname: req.body.lastname,
        phonenb: req.body.phonenb,
        birthdate: req.body.birthdate, // Consider converting this inside the if check below
        gender: req.body.gender,
        governorate: req.body.governorate,
        delegation: req.body.delegation,
        occupation: req.body.occupation,
        budget: req.body.budget,
        location: req.body.location,
        bio: req.body.bio,
        preferences: req.body.preferences,
        pfp1: req.file,
    };

    

    if (req.body.birthdate) {
        const birthdate = new Date(req.body.birthdate);
        if (!isNaN(birthdate.getTime())) {
            updates.birthdate = birthdate;
        } else {
            return res.status(400).json({ message: 'Invalid birthdate provided' });
        }
    }

    if (req.file) {
        updates.pfp1 = req.file.filename;  
    }

    try {
        const updatedUser = await User.findByIdAndUpdate(req.user._id, updates, { new: true });
        if (!updatedUser) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ message: "Preferences updated successfully", data: updatedUser });
    } catch (error) {
        console.error('Error updating preferences:', error);
        res.status(500).json({ message: 'Error updating preferences', error: error.message });
    }
});




const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;
    console.log(JSON.stringify(req.body))
    const user = await User.findOne({ email });
    if (!user) {
        console.log("User not found for email:", email);
    }
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '30d' });
        res.json({
            userId: user.userId,
            name: user.name,
            email: user.email,
            token: token,
        });
    } else {
        console.log("Password mismatch for user:", email);
        res.status(401).json({ message: 'Invalid email or password' });
    }
});


const updateUserProfile = asyncHandler(async (req, res) => {
    const user=await User.findById(req.user._id);
    if (user){
        user.name=req.body.name || user.name;
        user.lastname=req.body.lastname || user.lastname;
        user.email=req.body.email || user.email;
        user.phonenb=req.body.phonenb || user.phonenb;
        user.birthdate=req.body.birthdate || user.birthdate;
        user.gender=req.body.gender || user.gender;
        user.pfp1=req.body.pfp1 || user.pfp1;
        user.governorate=req.body.governorate || user.governorate;
        user.delegation=req.body.delegation || user.delegation;
        user.occupation=req.body.occupation || user.occupation;
        user.budget=req.body.budget || user.budget;
        user.location=req.body.location || user.location;
        user.bio=req.body.bio || user.bio;
        user.preferences=req.body.preferences || user.preferences;

        if(req.body.password){
            user.password=req.body.password;
        }
        const updatedUser= await user.save();
        res.json({
            userId:updatedUser.userId,
            name:updatedUser.name,
            lastname:updatedUser.lastname,
            email:updatedUser.email,
            phonenb:updatedUser.phonenb,
            birthdate:updatedUser.birthdate,
            gender:updatedUser.gender,
            pfp1:updatedUser.pfp1,
            governorate:updatedUser.governorate,
            delegation:updatedUser.delegation,
            occupation:updatedUser.occupation,
            budget:updatedUser.budget,
            location:updatedUser.location,
            bio:updatedUser.bio,
            preferences:updatedUser.preferences,
            token:jwt.sign({ id: updatedUser._id }, process.env.JWT_SECRET, { expiresIn: '30d' })
        })
    }
    else{
        res.status(404);
        throw new Error("User not found")
    }
});

const getFilteredUsers = async (filters, excludeUserId) => {
    const query = {
        userId: { $ne: excludeUserId } // Exclude the logged-in user's ID
    };
    
    // Retrieve the current user to access their matches list
    const currentUser = await User.findOne({userId:excludeUserId});
    if (!currentUser) {
        throw new Error('User not found');
    }
    
    // Add condition to exclude users from the currentUser's matches list
    if (currentUser.matches && currentUser.matches.length > 0) {
        query.userId = { $nin: currentUser.matches }; // Exclude all matched user IDs
    }
    
    if (filters.ageMax) {
        const currentDate = new Date();
        const minBirthDate = new Date(currentDate.getFullYear() - filters.ageMax, currentDate.getMonth(), currentDate.getDate());
        query.birthdate = { $gte: minBirthDate };
    }

    if (filters.budgetMax) {
        query.budget = { $lte: filters.budgetMax };
    }

    if (filters.homeStatus) {
        switch (filters.homeStatus) {
            case 'roommate_with_room':
                query.isHomeOwner = true;
                break;
            case 'roommate':
                query.isHomeOwner = false;
                break;
            case 'both':
                // No additional query needed
                break;
        }
    }

    if (filters.gender) {
        query.gender = filters.gender;
    }

    if (filters.governorate) {
        query.governorate = filters.governorate;
    }

    if (filters.delegation) {
        query.delegation = filters.delegation;
    }

    return User.find(query).select('-password');
};


  
  

// const buildQuery = (filters) => {
//     const query = {};
//     if (filters.homeStatus) {
//       query.isHomeOwner = filters.homeStatus === 'owner';
//     }
//     if (filters.budgetMax) {
//       query.budget = { $gte: Number(filters.budgetMin), $lte: Number(filters.budgetMax) };
//     }
//     if (filters.age) {
//       const today = new Date();
//       const currentYear = today.getFullYear();
//       const minBirthYear = currentYear - filters.age;
//       query.birthdate = { $lte: new Date(minBirthYear, today.getMonth(), today.getDate()) };
//     }
//     if (filters.governorate) {
//       query.governorate = filters.governorate;
//     }
//     if (filters.delegation) {
//       query.delegation = filters.delegation;
//     }
//     return query;
//   };


  const addMatch = asyncHandler(async (req, res) => {
    const { userId, matchedUserId } = req.body;

    const currentUser = await User.findOne({ userId: userId });
    const matchedUser = await User.findOne({ userId: matchedUserId });

    if (!currentUser || !matchedUser) {
        return res.status(404).json({ message: "One or both users not found" });
    }

    // Add to current user's match list if not already present
    if (!currentUser.matches.includes(matchedUserId)) {
        currentUser.matches.push(matchedUserId);
        await currentUser.save();
    }

    // Check if the other user has already matched, if so confirm mutual match
    if (matchedUser.matches.includes(userId)) {
        // Also ensure current user is in the other user's match list (for any edge cases)
        if (!matchedUser.matches.includes(userId)) {
            matchedUser.matches.push(userId);
            await matchedUser.save();
        }
        return res.status(200).json({ message: "Mutual match found!", match: true });
    } else {
        return res.status(200).json({ message: "Match registered successfully, waiting for mutual match.", match: false });
    }
});




const addHomeDetails = asyncHandler(async (req, res) => {
    console.log('Received body:', req.body);
    console.log('Received file:', req.file);
    file=req.file;
    try {
    const userId = req.user._id; // make sure user is correctly being extracted
    const {
        roomsNumber,
        rent,
        typelog,
        colocs,
        governorate,
        delegation,
        meuble,
        description,
    } = req.body;

    let homepic1 = file ? file.filename : null;
    

    const user = await User.findById(userId);
    if (!user) {
        res.status(404).json({ message: "User not found" });
        return;
    }

    // Assuming homeDetails is a subdocument or a field in the user document
    user.homeDetails = {
        roomsNumber,
        rent,
        typelog,
        colocs,
        governorate,
        delegation,
        meuble,
        description,
        homepic1,
    };
    user.isHomeOwner = true;
    
    await user.save();
    res.json({ message: "Home details updated successfully" });
    console.log(req.body);
        console.log(req.files); // Check if files are received
    } catch (error) {
        console.error("Error processing home details:", error);
        res.status(500).json({ message: "Internal Server Error", error: error.message });
    }
});
    



module.exports = { addHomeDetails };



module.exports = {
    loginUser,
    registerUser,
    updateUserPreferences,
    updateUserProfile,
    getFilteredUsers,
    addMatch,
    addHomeDetails
};