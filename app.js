const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const port = 3002;

// Middleware
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data store for tasks
let tasks = [
    { id: 1, title: 'Learn Node.js', description: 'Study Express and EJS', assignedTo: 'User', status: 'Pending', createdAt: new Date() },
    { id: 2, title: 'Build ChatGPT Clone', description: 'Complete the UI and API integration', assignedTo: 'User', status: 'Completed', createdAt: new Date() }
];

// Routes
app.get('/', (req, res) => {
    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'Completed').length,
        pending: tasks.filter(t => t.status === 'Pending').length
    };
    res.render('index', { tasks, stats });
});

app.post('/tasks', (req, res) => {
    const { title, description, assignedTo } = req.body;
    const newTask = {
        id: tasks.length + 1,
        title,
        description,
        assignedTo,
        status: 'Pending',
        createdAt: new Date()
    };
    tasks.push(newTask);
    res.redirect('/');
});

app.post('/tasks/:id/complete', (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.status = 'Completed';
    }
    res.redirect('/');
});

app.post('/tasks/:id/delete', (req, res) => {
    const id = parseInt(req.params.id);
    tasks = tasks.filter(t => t.id !== id);
    res.redirect('/');
});

app.listen(port, () => {
    console.log(`TaskMaster running at http://localhost:${port}`);
});