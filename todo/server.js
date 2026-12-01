
const express = require("express");
const app = express();
app.use(express.json());

let todos = [
    { id: 1, task: "Learn Node.js", completed: false },
    { id: 2, task: "Learn Express.js", completed: false }
];

app.get("/todos", (req, res) => {
    res.json(todos);
});

app.post("/todos", (req, res) => {
    const newTodo = {
        id: Date.now(),
        task: req.body.task,
        completed: false
    };
    todos.push(newTodo);

    res.json({
        message: "Todo Added Successfully",
        data: newTodo
    });
});

app.put("/todos/:id", (req, res) => {
    const id = Number(req.params.id)
    const todo = todos.find(item => item.id === id)
    if (!todo) {
        return res.status(404).json({ message: "Todo Not Found" });
    }

    todo.task = req.body.task ?? todo.task
    todo.completed = req.body.completed ?? todo.completed

    res.json({
        message: "Todo Updated Successfully",
        data: todo
    });
});

app.delete("/todos/:id", (req, res) => {

    const id = Number(req.params.id)

    todos = todos.filter(item => item.id !== id)

    res.json({
        message: "Todo Deleted Successfully",
        data: todos
    });
});

app.listen(5000, () => {
    console.log("Server running on port no-  5000");
});
