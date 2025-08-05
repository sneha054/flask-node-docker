const express = require('express');
const axios = require('axios');
const app = express();

const BACKEND_URL = 'http://flask-service:5000';

app.get('/', async (req, res) => {
  try {
    const response = await axios.get(BACKEND_URL);
    res.send(`<h1>Frontend says: ${response.data.message}</h1>`);
  } catch (err) {
    res.send(`<h1>Frontend failed to fetch from backend</h1>`);
  }
});

app.listen(3000, () => {
  console.log('Express app listening on port 3000');
});
