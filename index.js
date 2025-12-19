const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./db');

const app = express();
const PORT = process.env.PORT || 5000;

connectDB();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api', require('./routes/auth'));

app.get('/', (req, res) => {
    res.send('Server Running');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
