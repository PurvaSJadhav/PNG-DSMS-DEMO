// backend/routes/adminRoutes.js
const express = require("express");
const {
  getDrivers,
  addDriver,
  deleteDriver,
  getSecurities,
  addSecurity,
  deleteSecurity,
  addVehicle,
  getVehicles,
  deleteVehicle,
} = require("../controllers/adminController");

const { protect, authorize } = require("../middlewares/authMiddleware");
const { upload, uploadSecurityFiles, uploadVehicleFiles } = require("../middlewares/uploadMiddleware");

const router = express.Router();

// Driver routes
router.get("/drivers", protect, authorize("admin"), getDrivers);
router.post(
  "/drivers",
  protect,
  authorize("admin"),
  upload.fields([
    { name: "profilePhoto", maxCount: 1 },
    { name: "licensePhoto", maxCount: 1 },
    { name: "aadharCardPhoto", maxCount: 1 },
  ]),
  addDriver
);
router.delete("/drivers/:id", protect, authorize("admin"), deleteDriver);

// Security routes
router.get("/securities", protect, authorize("admin"), getSecurities);
router.post(
  "/securities",
  protect,
  authorize("admin"),
  upload.fields([
    { name: "aadharCardPhoto", maxCount: 1 }, 
    { name: "profilePhoto", maxCount: 1 },
  ]),
  addSecurity
);
router.delete("/securities/:id", protect, authorize("admin"), deleteSecurity);

// Vehicle routes
router.post('/vehicles', protect, authorize("admin"), uploadVehicleFiles, addVehicle);
router.get('/vehicles', protect, authorize("admin"), getVehicles);
router.delete('/vehicles/:id', protect, authorize("admin"), deleteVehicle);

module.exports = router;
