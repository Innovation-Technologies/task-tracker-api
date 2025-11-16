// src/db.js
const mongoose = require('mongoose');
async function connect(uri) {
  mongoose.set('strictQuery', true);
  await mongoose.connect(uri);
  console.log('[db] connected');
}
module.exports = { connect };

// src/server.js
const { connect } = require('./db');
connect(process.env.MONGODB_URI)
  .then(() => app.listen(PORT, () => console.log(`API on ${PORT}`)))
  .catch(err => console.error(err));