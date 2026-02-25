const express = require('express');
const dotenv = require('dotenv').config();
const dbConnect = require('./configs/dbConnect');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

//connect database
dbConnect();

//Get the express reference
const app = express();

///Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);

//Start the server
const port = process.env.PORT || 3000;
app.listen(port, () => {
    console.log('Server is running on port no. : ', port);
});
