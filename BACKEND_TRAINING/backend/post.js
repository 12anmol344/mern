const express = require('express');
const app = express();

app.use(express.json());


// create POST api
app.post('/data', (req, res) => {
    const receivedData = req.body;
    console.log(receivedData);
    res.send('Data received successfully');
});

// start the server
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});