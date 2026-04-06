const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const Todo = require('./models/Todo');
const authRoutes = require('./routes/auth');
const authMiddleware = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.log(err));

// Auth Routes
app.use('/auth', authRoutes);

// Create Todo (protected)
app.post('/todos', authMiddleware, async (req, res) => {
    try {
        const todo = new Todo({ text: req.body.text });
        await todo.save();
        res.status(201).json(todo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get All Todos (protected)
app.get('/todos', authMiddleware, async (req, res) => {
    const todos = await Todo.find();
    res.json(todos);
});

// Update Todo (protected)
app.put('/todos/:id', authMiddleware, async (req, res) => {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).send('Not found');
    todo.completed = !todo.completed;
    await todo.save();
    res.json(todo);
});

// Delete Todo (protected)
app.delete('/todos/:id', authMiddleware, async (req, res) => {
    await Todo.findByIdAndDelete(req.params.id);
    res.sendStatus(204);
});

app.listen(process.env.PORT, () =>
    console.log(`Server running on port ${process.env.PORT}`)
);