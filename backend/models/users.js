const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema({
    userId: {type: String,},

    email: {type: String,required: true,unique: true},

    password: {type: String,required: true},

    isAdmin: {type: Boolean,required: true,default: false},

    name: {type: String},

    lastname: {type: String},

    phonenb: {type: String},

    birthdate: { type: Date, default: null },

    gender: {type: String},

    pfp1: {type: String,default: "../frontend/src/default.jpg"},

    governorate: {type: String},

    delegation: {type: String},

    occupation: {type: String},

    budget: {type: Number},

    location: {type: String},

    bio: {type: String},

    preferences: [{type: String}],
    
    matches: [{ type: String, ref: 'User' }],

    isHomeOwner: { type: Boolean, default: false },

    homeDetails: {
        homepic1: { type: String },
        roomsNumber: { type: Number },
        rent: { type: Number },
        typelog:{ type: String },
        colocs:{ type: Number },
        governorate: { type: String },
        delegation: { type: String },
        meubles:{type:Number},
        description:{type: String},
    }
},
    
    {
    timestamps: true
});

userSchema.index({ governorate: 1, delegation: 1, budget: 1, birthdate: 1, isHomeOwner: 1 });

userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 8);
    }
    next();
});

const userModel = mongoose.model("users", userSchema);
module.exports = userModel;
