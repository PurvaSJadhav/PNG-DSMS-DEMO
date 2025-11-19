// backend/models/Vehicle.js

const mongoose = require('mongoose');

const vehicleSchema = new mongoose.Schema({
    registrationNumber: {
        type: String,
        required: [true, 'Registration number is required'],
        unique: true,
        uppercase: true,
    },
    companyModel: { 
        type: String,
        required: [true, 'Car company and model are required'],
    },
    fastagPhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
    },
    lastFastagDate: {
        type: Date,
        required: [true, 'Last FASTag date is required'],
    },
    maintenancePhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
    },
    maintenanceDate: {
        type: Date,
        required: [true, 'Maintenance date is required'],
    },
    pucPhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
    },
    pucDate: {
        type: Date,
        required: [true, 'PUC date is required'],
    },
    rcBookPhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
    },
    vehiclePhoto: {
        url: { type: String, required: true },
        fileId: { type: String, required: true },
    },
    status: {
        type: String,
        enum: ['available', 'in_use', 'maintenance'],
        default: 'available',
    },
    assignedDriver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Driver',
        default: null,
    },
}, { timestamps: true });

module.exports = mongoose.model('Vehicle', vehicleSchema);
