const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const router = require('./Routes');

// DB connection
require('./db');

// middleware
app.use(cors()); // 👈 IMPORTANT
app.use(express.json());


// routes
app.use('/users', router);

// server
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
