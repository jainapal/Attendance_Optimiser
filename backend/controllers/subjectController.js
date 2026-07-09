const Subject = require("../models/Subject");

const getSubjects = async (req, res) => {
  try {
    const subjects = await Subject.find({
      userId: req.user.userId,
    });

    res.json(subjects);
  } catch (err) {
    res.status(500).json({
      error: err.message,
    });
  }
};

const attendClass = async (req, res) => {
    try {
      const subject = await Subject.findOne({
        _id: req.params.id,
        userId: req.user.userId,
      });
  
      if (!subject) {
        return res.status(404).json({ error: "Subject not found" });
      }
  
      subject.attended += 1;
      subject.total += 1;
  
      await subject.save();
  
      res.json(subject);
    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
};

const missClass = async (req, res) => {
    try {
      const subject = await Subject.findOne({
        _id: req.params.id,
        userId: req.user.userId,
      });
  
      if (!subject) {
        return res.status(404).json({ error: "Subject not found" });
      }
  
      subject.total += 1;
  
      await subject.save();
  
      res.json(subject);
    } catch (err) {
      res.status(500).json({
        error: err.message,
      });
    }
};

const deleteSubject = async(req, res) => {
    try {
        const subject = await Subject.findOneAndDelete({
          _id: req.params.id,
          userId: req.user.userId,
        });
        if (!subject) return res.status(404).json({ error: 'Subject not found' });
        res.json({ message: 'Subject deleted successfully' });
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
}

const addSubject = async (req, res) => {
    const { name, days = [] } = req.body;

  try {
    const newSubject = new Subject({
      name,
      userId: req.user.userId,
      days,
      attended: 0,
      total: 0
    });
    await newSubject.save();
    res.status(201).json(newSubject);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}

const overrideAttendance = async (req, res) => {
    const { attended, total } = req.body;
  try {
    const subject = await Subject.findOne({
      _id: req.params.id,
      userId: req.user.userId,
    });
    if (!subject) return res.status(404).json({ error: 'Subject not found' });

    subject.attended = parseInt(attended, 10);
    subject.total = parseInt(total, 10);
    if (
      attended < 0 ||
      total < 0 ||
      attended > total
    ) {
      return res.status(400).json({
        error: "Invalid attendance values.",
      });
    }
    await subject.save();

    res.json(subject);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

const initializeDashboard = async (req, res) => {
    const { customizedSubjects } = req.body; 
    const userId = req.user.userId;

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
}

module.exports = {
  getSubjects,
  attendClass,
  missClass,
  deleteSubject,
  addSubject,
  overrideAttendance,
  initializeDashboard
};