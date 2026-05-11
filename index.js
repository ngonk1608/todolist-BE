const envFile = process.env.NODE_ENV === 'production' ? '.env.production' : '.env.development'
require('dotenv').config({path: envFile})
const express = require('express')
const cors = require('cors');
const app = express()
const morgan = require('morgan')
const helmet = require('helmet')

const todoRoutes = require('./routes/todos')

const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/todolist-demo')
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

app.use(cors());

app.use(helmet())

app.use(express.json())

app.use(express.urlencoded({ extended: true }))

app.use("/avatar", express.static('public'))
app.use("/profile", express.static('assets'))

if (app.get('env') === 'development') {
    app.use(morgan('dev'))
    console.log('morgan enabled in development mode')
}

app.use("/api/todos", todoRoutes)

app.get('env')

// app.get('/', (req, res) => {
//     // res.send('this is my first project with nodejs')
//     res.render('template', { title: 'Todo list API', 
//         heading: 'welcome to my todo list API', content: 'this is the home page of my todo list API' })
// })

const PORT = process.env.PORT || 3001

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})