const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
    task: { type: String, required: true },
    tags: { type: [String] },
    status: { type: String, enum: ['todo', 'doing', 'done'], default: 'todo' },
})

const Todo = mongoose.model('Todo', todoSchema)

module.exports = Todo