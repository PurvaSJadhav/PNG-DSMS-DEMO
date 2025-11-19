// backend/controllers/adminController.js
const Driver = require("../models/Driver");
const DriverDetails = require("../models/DriverDetails");
const Security = require("../models/Security");
const SecurityDetails = require("../models/SecurityDetails");
const Vehicle = require("../models/Vehicle");
const imagekit = require('../config/imagekit');

// @desc    Get all drivers with details
// @route   GET /api/admin/drivers
// @access  Admin only
exports.getDrivers = async (req, res) => {
  try {
    // populate details from DriverDetails
    const drivers = await Driver.find().populate("details");

    const formatted = drivers.map((d) => ({
      _id: d._id,
      email: d.email,
      fullName: d.details?.fullName || "",
      aadharNumber: d.details?.aadharNumber || "",
      mobileNumber: d.details?.mobileNumber || "",
      gender: d.details?.gender || "",
      dateOfBirth: d.details?.dateOfBirth || null,
      profilePhoto: d.details?.profilePhoto || null,
      aadharCardPhoto: d.details?.aadharCardPhoto || null,
      licensePhoto: d.details?.licensePhoto || null,
    }));

    res.json({ success: true, drivers: formatted });
  } catch (err) {
    console.error("Error fetching drivers:", err);
    res.status(500).json({ success: false, message: "Error fetching drivers" });
  }
};

// @desc    Add new driver with details
// @route   POST /api/admin/drivers
// @access  Admin only
exports.addDriver = async (req, res) => {
  try {
    const {
      email,
      password,
      fullName,
      mobileNumber,
      aadharNumber,
      gender,
      dateOfBirth,
    } = req.body;

    // Check if driver already exists
    const existingDriver = await Driver.findOne({ email });
    if (existingDriver) {
      return res.status(400).json({
        success: false,
        message: 'Driver with this email already exists',
      });
    }

    // 1️⃣ Create driver
    const driver = await Driver.create({ email, password });

    // 2️⃣ Upload files to ImageKit if present
    const filesData = {};
    if (req.files) {
      const uploadPromises = Object.keys(req.files).map(async (key) => {
        const file = req.files[key][0];
        const uploadResponse = await imagekit.upload({
          file: file.buffer,
          fileName: `${key}-${Date.now()}-${file.originalname}`,
        });
        filesData[key] = {
          url: uploadResponse.url,
          fileId: uploadResponse.fileId,
        };
      });
      await Promise.all(uploadPromises);
    }

    // 3️⃣ Create DriverDetails
    const details = await DriverDetails.create({
      driverId: driver._id,
      fullName,
      mobileNumber,
      aadharNumber,
      gender,
      dateOfBirth,
      ...filesData,
    });

    // 4️⃣ Link details to driver
    driver.details = details._id;
    await driver.save();

    // 5️⃣ Return populated driver
    const populatedDriver = await Driver.findById(driver._id).populate('details');

    res.status(201).json({
      success: true,
      message: 'Driver created successfully',
      driver: {
        _id: populatedDriver._id,
        email: populatedDriver.email,
        fullname: populatedDriver.details?.fullName || '',
        aadhar: populatedDriver.details?.aadharNumber || '',
        mobile: populatedDriver.details?.mobileNumber || '',
        gender: populatedDriver.details?.gender || '',
        dateOfBirth: populatedDriver.details?.dateOfBirth || '',
        profilePhoto: populatedDriver.details?.profilePhoto || null,
        licensePhoto: populatedDriver.details?.licensePhoto || null,
        aadharCardPhoto: populatedDriver.details?.aadharCardPhoto || null,
      },
    });
  } catch (error) {
    console.error('Add Driver Error:', error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete driver by ID
// @route   DELETE /api/admin/drivers/:id
// @access  Admin only
exports.deleteDriver = async (req, res) => {
  try {
    const driver = await Driver.findById(req.params.id);
    if (!driver) {
      return res.status(404).json({ success: false, message: "Driver not found" });
    }

    // Delete linked DriverDetails and associated images
    if (driver.details) {
      const details = await DriverDetails.findById(driver.details);
      if (details) {
        const imageFields = ["profilePhoto", "aadharCardPhoto", "licensePhoto"];
        for (const field of imageFields) {
          if (details[field]?.fileId) {
            await imagekit.deleteFile(details[field].fileId); // delete from ImageKit
          }
        }

        // Use findByIdAndDelete instead of remove()
        await DriverDetails.findByIdAndDelete(driver.details);
      }
    }

    // Delete driver
    await Driver.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Driver deleted successfully" });
  } catch (error) {
    console.error("Delete Driver Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all securities with their details
// @route   GET /api/admin/securities
// @access  Admin only
exports.getSecurities = async (req, res) => {
  try {
    // Fetch all securities and populate the linked details
    const securities = await Security.find().populate("details");

    // Format the data for the response
    const formatted = securities.map((s) => ({
      _id: s._id,
      email: s.email,
      fullName: s.details?.fullName || "",
      aadharNumber: s.details?.aadharNumber || "",
      mobileNumber: s.details?.mobileNumber || "",
      gender: s.details?.gender || "",
      dateOfBirth: s.details?.dateOfBirth || null,
      weaponLicenseNumber: s.details?.weaponLicenseNumber || "",
      weaponId: s.details?.weaponId || "",
      profilePhoto: s.details?.profilePhoto || null,
      aadharCardPhoto: s.details?.aadharCardPhoto || null,
      isApproved: s.details?.isApproved ?? true,
    }));

    res.status(200).json({ success: true, securities: formatted });
  } catch (error) {
    console.error("Error fetching securities:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching securities",
    });
  }
};

// @desc    Add new security with details
// @route   POST /api/admin/securities
// @access  Admin only
exports.addSecurity = async (req, res) => {
  try {
    const {
      email,
      password,
      fullName,
      mobileNumber,
      aadharNumber,
      gender,
      dateOfBirth,
      weaponLicenseNumber,
      weaponId,
    } = req.body;

    // 1️⃣ Check if security exists
    const existingSecurity = await Security.findOne({ email });
    if (existingSecurity) {
      return res.status(400).json({
        success: false,
        message: "Security with this email already exists",
      });
    }

    // 2️⃣ Create Security
    const security = await Security.create({ email, password });

    // 3️⃣ Upload files to ImageKit
    const filesData = {};

    if (req.files?.aadharCardPhoto) {
      const file = req.files.aadharCardPhoto[0];
      const uploadResponse = await imagekit.upload({
        file: file.buffer,
        fileName: `aadhar-${Date.now()}-${file.originalname}`,
      });
      filesData.aadharCardPhoto = {
        url: uploadResponse.url,
        fileId: uploadResponse.fileId,
      };
    }

    if (req.files?.profilePhoto) {
      const file = req.files.profilePhoto[0];
      const uploadResponse = await imagekit.upload({
        file: file.buffer,
        fileName: `profile-${Date.now()}-${file.originalname}`,
      });
      filesData.profilePhoto = {
        url: uploadResponse.url,
        fileId: uploadResponse.fileId,
      };
    }

    if (req.files?.licensePhoto) {
      const file = req.files.licensePhoto[0];
      const uploadResponse = await imagekit.upload({
        file: file.buffer,
        fileName: `license-${Date.now()}-${file.originalname}`,
      });
      filesData.licensePhoto = {
        url: uploadResponse.url,
        fileId: uploadResponse.fileId,
      };
    }

    // 4️⃣ Create SecurityDetails
    const details = await SecurityDetails.create({
      securityId: security._id,
      fullName,
      mobileNumber,
      aadharNumber,
      gender,
      dateOfBirth,
      weaponLicenseNumber,
      weaponId,
      ...filesData,
    });

    // 5️⃣ Link details to security
    security.details = details._id;
    await security.save();

    // 6️⃣ Return populated security
    const populatedSecurity = await Security.findById(security._id).populate("details");

    res.status(201).json({
      success: true,
      message: "Security created successfully",
      security: {
        _id: populatedSecurity._id,
        email: populatedSecurity.email,
        fullName: populatedSecurity.details?.fullName || "",
        aadharNumber: populatedSecurity.details?.aadharNumber || "",
        mobileNumber: populatedSecurity.details?.mobileNumber || "",
        gender: populatedSecurity.details?.gender || "",
        dateOfBirth: populatedSecurity.details?.dateOfBirth || "",
        weaponLicenseNumber: populatedSecurity.details?.weaponLicenseNumber || "",
        weaponId: populatedSecurity.details?.weaponId || "",
        aadharCardPhoto: populatedSecurity.details?.aadharCardPhoto || null,
        profilePhoto: populatedSecurity.details?.profilePhoto || null,
        licensePhoto: populatedSecurity.details?.licensePhoto || null,
      },
    });
  } catch (error) {
    console.error("Add Security Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete security by ID
// @route   DELETE /api/admin/securities/:id
// @access  Admin only
exports.deleteSecurity = async (req, res) => {
  try {
    const security = await Security.findById(req.params.id);
    if (!security) {
      return res.status(404).json({ success: false, message: "Security not found" });
    }

    // Delete linked SecurityDetails and associated images
    if (security.details) {
      const details = await SecurityDetails.findById(security.details);
      if (details) {
        const imageFields = ["aadharCardPhoto", "profilePhoto", "licensePhoto"];
        for (const field of imageFields) {
          if (details[field]?.fileId) {
            await imagekit.deleteFile(details[field].fileId); // delete from ImageKit
          }
        }

        // Delete the SecurityDetails document
        await SecurityDetails.findByIdAndDelete(security.details);
      }
    }

    // Delete security
    await Security.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Security deleted successfully" });
  } catch (error) {
    console.error("Delete Security Error:", error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Vehicles
exports.getVehicles = async (req, res) => {
    try {
        const vehicles = await Vehicle.find().populate('assignedDriver', 'fullName mobileNumber');
        res.status(200).json({ vehicles });
    } catch (error) {
        console.error('Get Vehicles Error:', error);
        res.status(500).json({ message: error.message || 'Failed to fetch vehicles' });
    }
};

// Add Vehicle
exports.addVehicle = async (req, res) => {
  try {
    const { registrationNumber, companyModel, pucDate, maintenanceDate, lastFastagDate } = req.body;

    if (!registrationNumber || !companyModel || !pucDate || !maintenanceDate || !lastFastagDate) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (!req.files) return res.status(400).json({ message: 'All vehicle images are required' });

    // Upload each file to ImageKit
    const uploadedFiles = {};
    for (const key of ['vehiclePhoto','rcBookPhoto','pucPhoto','maintenancePhoto','fastagPhoto']) {
      const file = req.files[key][0];
      const uploaded = await imagekit.upload({ file: file.buffer, fileName: file.originalname });
      uploadedFiles[key] = { url: uploaded.url, fileId: uploaded.fileId };
    }

    const vehicle = await Vehicle.create({
      registrationNumber,
      companyModel,
      pucDate,
      maintenanceDate,
      lastFastagDate,
      ...uploadedFiles
    });

    res.status(201).json({ message: 'Vehicle added successfully', vehicle });
  } catch (error) {
    console.error('Add Vehicle Error:', error);
    res.status(500).json({ message: error.message || 'Failed to add vehicle' });
  }
};


// delete vehicles
exports.deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: 'Vehicle not found' });

    // Delete images from ImageKit
    for (const key of ['vehiclePhoto', 'rcBookPhoto', 'pucPhoto', 'maintenancePhoto', 'fastagPhoto']) {
      if (vehicle[key]?.fileId) {
        await imagekit.deleteFile(vehicle[key].fileId);
      }
    }

    // Correct deletion
    await Vehicle.findByIdAndDelete(req.params.id);

    res.status(200).json({ message: 'Vehicle deleted successfully' });
  } catch (error) {
    console.error('Delete Vehicle Error:', error);
    res.status(500).json({ message: error.message || 'Failed to delete vehicle' });
  }
};