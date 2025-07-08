const express = require('express');
const bodyParser = require('body-parser');
const fetch = require('node-fetch'); // For sending HTTP requests

const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

app.post('/submit-form', async (req, res) => {
    try {
        const response = await fetch('http://backend:5000/process', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(req.body)
        });

        const result = await response.json();
        res.send(`<h1>Flask Response</h1><p>${JSON.stringify(result)}</p>`);
    } catch (error) {
        console.error(error);
        res.status(500).send('Error communicating with backend');
    }
});

app.listen(PORT, () => {
    console.log(`Frontend running on http://localhost:${PORT}`);
});
