const express = require('express');
const router = express.Router();


let tasks = [
    { id: 1, title: "Learn Node", completed: false }
];

// GET all
app.get("/", (req, res) => {
    let results = tasks;
    if(req.query.completed !== undefined) {
        const completed = req.query.completed === "true";
        result = tasks.filter(t => t.completed === completed);
    }

    res.status(200).json(tasks);
});

// GET by id
app.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json(task);
});

// CREATE
app.post("/", (req, res) => {
    const { title } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({message: "title is required"});
    } 

    const newTask = {
        id: tasks.length + 1,
        title,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// UPDATE
app.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { title, completed } = req.body;

    const task = tasks.find(t => t.id === id);

    if (!task) {
        return res.status(404).json({ message: "Task not found" });
    }

    if (title !== undefined) task.title = title;
    if (completed !== undefined) task.completed = completed;

    res.status(200).json(task);
});

// DELETE
app.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const index = tasks.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Task not found" });
    }

    const deletedTask = tasks.splice(index, 1);

    res.status(200).json(deletedTask[0]);
});
