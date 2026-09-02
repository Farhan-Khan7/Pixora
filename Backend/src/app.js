const express = require('express');
const cookieParser = require('cookie-parser')
const authRouter = require('./routes/authRoutes')
const postRouter = require('./routes/postRoutes')


const app = express();
app.use(express.json());
app.use(cookieParser());

// Authentication API calling
app.use('/api/auth' , authRouter);

app.use('/api/posts' , postRouter);



module.exports = app