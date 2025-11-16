// src/app.js
require('dotenv').config();

const taskRoutes = require('./routes/tasks');
app.use(taskRoutes);

const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (_, res) => res.json({ ok: true }));

module.exports = app;