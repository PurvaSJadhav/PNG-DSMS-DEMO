// models/DriverDetails.js
const mongoose = require('mongoose');

const driverDetailsSchema = new mongoose.Schema({
    driverId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        required: true,
    },
    fullName: { type: String },
    mobileNumber: { type: String },
    aadharNumber: { type: String },
    gender: {
        type: String,
        enum: ['male', 'female', 'other'],
        default: null
    },
    dateOfBirth: {
        type: Date,
        default: null
    },
    profilePhoto: {
        url: String,
        fileId: String
    },
    licensePhoto: {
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
driverDetailsSchema.methods.isProfileComplete = function() {
    return !!(
        this.fullName &&
        this.mobileNumber &&
        this.aadharNumber &&
        this.gender &&
        this.dateOfBirth &&
        this.profilePhoto?.url &&
        this.licensePhoto?.url &&
        this.aadharCardPhoto?.url
    );
};

module.exports = mongoose.model('DriverDetails', driverDetailsSchema);
