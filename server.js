const express = require('express');
const app = express();
app.use(express.json());

app.get('/', (req,res) => res.send ('Welcome to Uer API!'));

app.post('/register', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) return res.status(400).json({ error: 'Missing fileds' });
    // Simulate DB save
    res.status(201).json({ message: `Registered: ${name} (${email})`});
});

app.get('/user/id:id', (req, res) => {
    res.json({ id: req.params.id, name: 'SampleUser' });
})

app.listen(3000, () => console.log('API live on port 3000'));
