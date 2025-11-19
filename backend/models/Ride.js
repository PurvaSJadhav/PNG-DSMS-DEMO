// models/Ride.js
const mongoose = require('mongoose');

const rideSchema = new mongoose.Schema({
    driverId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        required: true,
    },
    startLocation: {
        type: String,
        required: true
    },
    endLocation: {
        type: String,
        required: true
    },
    vehicle: {
        type: mongoose.Schema.Types.ObjectId, 
        ref: 'Vehicle',                   
        required: true,
    },
    driverWithCarPhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true }
    },
    meterPhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true }
    },
    status: {
        type: String,
        enum: ['ongoing', 'completed'],
        default: 'ongoing',
    },
    startTime: {
        type: Date,
        default: Date.now
    },
    endTime: {
        type: Date
    },
}, { timestamps: true });

module.exports = mongoose.model('Ride', rideSchema);