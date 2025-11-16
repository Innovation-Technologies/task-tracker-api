// src/models/Task.js
const { Schema, model } = require('mongoose');
const TaskSchema = new Schema({
  title: { type: String, required: true },
  description: String,
  status: { type: String, enum: ['todo','doing','done'], default: 'todo' },
  dueDate: Date
}, { timestamps: true });
module.exports = model('Task', TaskSchema);