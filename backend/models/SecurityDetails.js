// models/SecurityDetails.js
const mongoose = require('mongoose');

const securityDetailsSchema = new mongoose.Schema({
    securityId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Security',
        required: true,
    },
    fullName: { type: String, default: null },
    mobileNumber: { type: String, default: null },
    aadharNumber: { type: String, default: null },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        default: null
    },
    dateOfBirth: {
        type: Date,
        default: null
    },
    weaponLicenseNumber: { type: String, default: null },
    weaponId: { type: String, default: null },
    profilePhoto: {    
        url: String,
        fileId: String
    },
    aadharCardPhoto: {
        url: String,
        fileId: String
    },
    isApproved: { type: Boolean, default: true },
    pendingUpdates: { type: Object, default: null }
});

// Method to check if the profile is complete
securityDetailsSchema.methods.isProfileComplete = function() {
    return !!(
        this.fullName &&
        this.mobileNumber &&
        this.aadharNumber &&
        this.gender &&
        this.dateOfBirth &&
        this.weaponLicenseNumber &&
        this.weaponId &&
        this.aadharCardPhoto?.url &&
        this.profilePhoto?.url
    );
};

module.exports = mongoose.model('SecurityDetails', securityDetailsSchema);
