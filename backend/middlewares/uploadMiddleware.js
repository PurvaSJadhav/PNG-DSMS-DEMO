// middlewares/uploadMiddleware.js
const multer = require('multer');
const path = require('path');

// Set up storage for uploaded files
const storage = multer.memoryStorage();

// Create the multer instance
const upload = multer({
    storage: storage,
    fileFilter: function (req, file, cb) {
        // Accept images only
        if (!file.mimetype.startsWith('image/')) {
            return cb(new Error('Only image files are allowed!'), false);
        }
        cb(null, true);
    },
    limits: { fileSize: 5 * 1024 * 1024 } // 5MB file size limit
});

const uploadSecurityFiles = upload.fields([
  { name: 'aadharCardPhoto', maxCount: 1 },
  { name: 'profilePhoto', maxCount: 1 }, 
]);

const uploadVehicleFiles = upload.fields([
  { name: 'vehiclePhoto', maxCount: 1 },
  { name: 'rcBookPhoto', maxCount: 1 },
  { name: 'pucPhoto', maxCount: 1 },
  { name: 'maintenancePhoto', maxCount: 1 },
  { name: 'fastagPhoto', maxCount: 1 },
]);

module.exports = { upload, uploadSecurityFiles, uploadVehicleFiles };