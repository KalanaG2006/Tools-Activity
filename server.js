const express = require('express');
const app = express();
const port = 3000;

app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));

let username = "";

// POST request
app.post('/submit', (req, res) => {

    username = req.body.name;

    res.redirect('/greet');
});

// GET request
app.get('/greet', (req, res) => {

    res.send(`<h1>Hello, ${username}!</h1>
              <a href="/">Go Back</a>`);
});

app.listen(port, () => {
    console.log("Server running on http://localhost:3000");
});