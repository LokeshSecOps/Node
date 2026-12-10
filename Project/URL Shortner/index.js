const express = require('express')
const { connectToMongoDB } = require('./connect')
const cookieParser = require('cookie-parser')
const path = require('path') //
const {} = require('./Middleware/auth')

const URL = require('./models/url')
const app = express()
const PORT = 8001

// Routes
const urlRoute = require('./routes/url')
const staticRoute = require('./routes/staticRouter')
const userRoute = require('./routes/user')
const { restrictToLoggedinUserOnly } = require('./Middleware/auth')

connectToMongoDB('mongodb://127.0.0.1:27017/short-url')
.then(() => console.log('MongoDB connected'))

app.set('view engine','ejs') //
app.set('views',path.resolve('./views')) //

// Middleware
app.use(express.json())
app.use(express.urlencoded({extended:false}))
app.use(cookieParser())

// Route
app.use('/url',restrictToLoggedinUserOnly,urlRoute) // inline middleware
app.use('/user',userRoute)
app.use('/',staticRoute)


app.listen(PORT, () => console.log(`Server has been started on ${PORT}`))
