const express = require('express');
const Report = require('../models/Report');
const router = express.Router();

// GET all reports optionally filtering by week and department
router.get('/', async (req, res) => {
  try {
    const { department, weekStartDate } = req.query;
    let query = {};
    if (department) query.department = department;
    if (weekStartDate) query.weekStartDate = weekStartDate;

    const reports = await Report.find(query);
    res.json(reports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST to create a new weekly report (if missing)
router.post('/', async (req, res) => {
  const { weekStartDate, weekEndDate, department } = req.body;
  try {
    let report = await Report.findOne({ weekStartDate, department });
    if (!report) {
      report = await Report.create({ weekStartDate, weekEndDate, department });
    }
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET specific report
router.get('/:id', async (req, res) => {
  try {
    const report = await Report.findById(req.params.id);
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// PUT to add or update an entry in a section
router.put('/:id/sections/:sectionName', async (req, res) => {
  try {
    const { id, sectionName } = req.params;
    const { entryId, data } = req.body; // if entryId is present, we update. Otherwise, push.

    const report = await Report.findById(id);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    if (!Array.isArray(report[sectionName])) {
      return res.status(400).json({ message: 'Invalid section name' });
    }

    if (entryId) {
      // Update existing entry
      const entry = report[sectionName].id(entryId);
      if (!entry) return res.status(404).json({ message: 'Entry not found' });
      Object.assign(entry, data);
    } else {
      // Add new entry
      report[sectionName].push(data);
    }

    await report.save();
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE an entry from a section
router.delete('/:id/sections/:sectionName/:entryId', async (req, res) => {
  try {
    const { id, sectionName, entryId } = req.params;
    const report = await Report.findById(id);
    if (!report) return res.status(404).json({ message: 'Report not found' });

    if (!Array.isArray(report[sectionName])) {
      return res.status(400).json({ message: 'Invalid section name' });
    }

    report[sectionName].pull({ _id: entryId });
    await report.save();
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});
// PATCH to update report status
router.patch('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    const report = await Report.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!report) return res.status(404).json({ message: 'Report not found' });
    res.json(report);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
