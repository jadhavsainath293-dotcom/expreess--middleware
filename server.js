const express = require('express');

const app = express();

// Parse URL-encoded bodies (for form submissions)
app.use(express.urlencoded({ extended: true }));

// custom middleware function
app.use((req, res, next) => {
    console.log('Time:', Date.now())  
     next(); // Pass control to the next handler
});

app.get('/', (req, res) => {
    res.send('Congratulation! Your Express server is running successfully');
});

app.get('/form', (req, res) => {
    res.send(`
        <form method="POST" action="/submit">
            <input type="text" name="name"/>
            <button type="submit">submit</button>
        </form>
    `);
});

app.post('/submit', (req, res) => {
    const { name } = req.body;
    res.send(`Received: ${name}`);
});

app.listen(3000, () => {
    console.log('Server is running on port 3000');
});



    

