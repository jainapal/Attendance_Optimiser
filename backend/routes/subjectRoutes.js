const express = require('express');
const router = express.Router();
const authMiddleware = require("../middleware/authMiddleware");
const { getSubjects,attendClass,missClass,deleteSubject,addSubject,overrideAttendance,initializeDashboard} = require("../controllers/subjectController");
const { validateSubject } = require("../validators/subjectValidator");
const validationMiddleware = require("../middleware/validationMiddleware");



// Bulk initialize a new user's dashboard with their customized template
router.post("/initialize", authMiddleware, initializeDashboard);

// Get all subjects for a specific user to display on their dashboard
router.get("/",authMiddleware, getSubjects);
  
  router.put("/:id/attend", authMiddleware, attendClass);
  router.put("/:id/miss", authMiddleware, missClass);

  // 1. ADD A SINGLE SUBJECT MID-SEMESTER
router.post("/",authMiddleware,validateSubject,validationMiddleware, addSubject);


// 2. DELETE/DROP A SUBJECT
router.delete("/:id",authMiddleware, deleteSubject);

// 3. MANUALLY OVERRIDE/CORRECT ATTENDANCE COUNTS
router.put("/:id/override",authMiddleware, overrideAttendance);


module.exports = router;