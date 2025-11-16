// src/routes/tasks.js
const express = require('express');
const Task = require('../models/Task');
const router = express.Router();

router.post('/tasks', async (req, res) => {
  const { title, description, dueDate } = req.body;
  if (!title) return res.status(400).json({ message: 'title required' });
  const task = await Task.create({ title, description, dueDate });
  res.status(201).json(task);
});

router.get('/tasks', async (req, res) => {
  const { status, page = 1, limit = 10 } = req.query;
  const query = status ? { status } : {};
  const tasks = await Task.find(query)
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(Number(limit));
  res.json(tasks);
});

router.put('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    const updated = await Task.findByIdAndUpdate(id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'not found' });
    res.json(updated);
  });
  
  router.delete('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    const deleted = await Task.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'not found' });
    res.status(204).send();
  });

module.exports = router;