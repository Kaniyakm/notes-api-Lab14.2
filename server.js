const express = require('express');
const connectDB = require('./config/db');
require('dotenv').config();

const app = express();
app.use(express.json());

connectDB();

// mount routes
app.use('/api/notes', require('./routes/api/notes'));

// simple health check
app.get('/', (req, res) => res.send('Notes API running'));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));