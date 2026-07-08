const express = require('express');
const router = express.Router();
const Subject = require('../models/Subject');

// @route   POST /api/subjects/initialize
// @desc    Bulk initialize a new user's dashboard with their customized template
router.post('/initialize', async (req, res) => {
  const { userId, customizedSubjects } = req.body; 

  // Basic validation to protect our database
  if (!userId || !customizedSubjects || !Array.isArray(customizedSubjects)) {
    return res.status(400).json({ error: "Missing userId or subjects array." });
  }

  try {
    // 1. Safety check: Does this user already have data?
    const existingSubjects = await Subject.find({ userId });
    if (existingSubjects.length > 0) {
      return res.status(400).json({ error: "Dashboard already initialized for this user." });
    }

    // 2. Map the incoming subject names to fit our database schema
    // Expecting customizedSubjects to look like: [{ name: "Mathematics" }, { name: "OS" }]
    const subjectsToSave = customizedSubjects.map(subject => ({
      name: subject.name,
      userId: userId,
      // use numbers provided by user or deafult to 0 if left blank
      attended: typeof subject.attended !== 'undefined' ? parseInt(subject.attended, 10) : 0,
      total: typeof subject.total !== 'undefined' ? parseInt(subject.total, 10) : 0,
      days: subject.days || []
    }));

    // 3. Bulk insert everything into MongoDB in one trip
    const savedSubjects = await Subject.insertMany(subjectsToSave);
    
    res.status(201).json({
      message: "Dashboard initialized successfully!",
      subjects: savedSubjects
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// @route   GET /api/subjects/:userId
// @desc    Get all subjects for a specific user to display on their dashboard
router.get('/:userId', async (req, res) => {
    try {
      const subjects = await Subject.find({ userId: req.params.userId });
      res.json(subjects);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // @route   PUT /api/subjects/:id/attend
  // @desc    Increment both attended and total classes by 1
  router.put('/:id/attend', async (req, res) => {
    try {
      const subject = await Subject.findById(req.params.id);
      if (!subject) return res.status(404).json({ error: 'Subject not found' });
  
      subject.attended += 1;
      subject.total += 1;
      await subject.save();
  
      res.json(subject);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });
  
  // @route   PUT /api/subjects/:id/miss
  // @desc    Increment only total classes by 1 (Missed class)
  router.put('/:id/miss', async (req, res) => {
    try {
      const subject = await Subject.findById(req.params.id);
      if (!subject) return res.status(404).json({ error: 'Subject not found' });
  
      subject.total += 1;
      await subject.save();
  
      res.json(subject);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  // 1. ADD A SINGLE SUBJECT MID-SEMESTER
// @route   POST /api/subjects/
router.post('/', async (req, res) => {
  const { userId, name, days = [] } = req.body;

  try {
    const newSubject = new Subject({
      name,
      userId,
      days,
      attended: 0,
      total: 0
    });
    await newSubject.save();
    res.status(201).json(newSubject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// 2. DELETE/DROP A SUBJECT
// @route   DELETE /api/subjects/:id
router.delete('/:id', async (req, res) => {
  try {
    const subject = await Subject.findByIdAndDelete(req.params.id);
    if (!subject) return res.status(404).json({ error: 'Subject not found' });
    res.json({ message: 'Subject deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. MANUALLY OVERRIDE/CORRECT ATTENDANCE COUNTS
// @route   PUT /api/subjects/:id/override
router.put('/:id/override', async (req, res) => {
  const { attended, total } = req.body;
  try {
    const subject = await Subject.findById(req.params.id);
    if (!subject) return res.status(404).json({ error: 'Subject not found' });

    subject.attended = parseInt(attended, 10);
    subject.total = parseInt(total, 10);
    await subject.save();

    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;