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

module.exports = router;

// src/app.js
const taskRoutes = require('./routes/tasks');
app.use(taskRoutes);