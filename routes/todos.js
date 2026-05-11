const express = require('express')
const router = express.Router()

const Todo = require('../model/todo')

const todosArr = [
    {
        id: 1,
        task: 'create API for project todo list',
        tags: ['nodejs', 'javascript'],
        status: 'todo'
    },
    {
        id: 2,
        task: 'create API get list for project todo list',
        tags: ['nodejs', 'javascript'],
        status: 'todo'
    },
    {
        id: 3,
        task: 'UI for project todo list',
        tags: ['reactjs', 'javascript'],
        status: 'done'
    }
]

router.get('/', async (req, res) => {
    console.log('req.query :>> ', req.query);
    const currentPage = parseInt(req.query.page) || 1
    const perpage = parseInt(req.query.perpage) || 20
    // const result = await Todo.find({tags: "React"}).limit(perpage).skip((currentPage - 1) * perpage)
    const result = await Todo.find().limit(perpage).skip((currentPage - 1) * perpage)
    const count = await Todo.countDocuments({tags: "HTML", status: "todo"})
    // const todos = await Todo.find({task: /\bCreate\b/i})
    res.json(result)
})

router.get('/:id', async (req, res) => {
    const id = req.params.id
    const param = req.query
    const todo = await Todo.findById(id)
    if (todo) {
        res.json(todo)
    } else {
        res.status(404).send({ message: 'todo not found' })
    }
})

router.post('/', async (req, res) => {
    const todo = req.body
    // const newTodo = {
    //     id: todosArr[todosArr.length - 1].id + 1,
    //     task: todo.task,
    //     tags: todo.tags,
    //     status: todo.status
    // }
    if (!todo.task) {
        return res.status(400).json({ message: 'task is required' })
    }
    if (!todo.tags) {
        return res.status(400).json({ message: 'tags is required' })
    }
    if (!todo.status) {
        return res.status(400).json({ message: 'status is required' })
    }
    if (todo) {
        const newTodo = new Todo({
            task: todo.task,
            tags: todo.tags,
            status: todo.status
        }) 
        const storedTodo = await newTodo.save()
        // todosArr.push(newTodo)
        res.status(201).json({ message: 'todo created successfully', data: storedTodo })
    } else {
        res.status(400).send({ message: 'invalid todo data' })
    }
})

router.put('/:id', async (req, res) => {
    const id = req.params.id
    const todo = req.body
    const { task, tags, status } = todo
    if (!task) {
        return res.status(400).json({ message: 'task is required' })
    }
    if (!tags) {
        return res.status(400).json({ message: 'tags is required' })
    }
    if (!status) {
        return res.status(400).json({ message: 'status is required' })
    }
    const resultUpdated = await Todo.findByIdAndUpdate(id, {$set: { task, tags, status }}, { new: true, runValidators: true })

    // const updateMany = await Todo.updateMany({status: "todo"}, {$set: {status: "doing"}})
    console.log('resultUpdated :>> ', resultUpdated);
    if (resultUpdated) {
        res.json({ message: 'todo updated successfully', data: resultUpdated })
    } else {
        res.status(404).send({ message: 'todo not found' })
    }
})

router.delete('/:id', async (req, res) => {
    const id = req.params.id
    const todo = await Todo.findByIdAndDelete(id)
    if (todo) {
        res.json({ message: 'todo deleted successfully', data: todo })
    } else {
        res.status(404).send({ message: 'todo not found' })
    }
})

module.exports = router