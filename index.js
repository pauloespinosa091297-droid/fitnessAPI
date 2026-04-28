require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const auth = require('./auth'); 
const userRoutes = require('./routes/user');
const workoutRoutes = require('./routes/workout');

const app = express();

// Database Connection
mongoose.connect(process.env.MONGODB_STRING);
const db = mongoose.connection;

db.on('error', console.error.bind(console, 'connection error:'));
db.once('open', () => console.log('Now connected to MongoDB Atlas'));

// Middleware
const corsOption = {
    origin: ['http://localhost:8000'], 
    credentials: true, 
};

app.use(express.json());
app.use(cors(corsOption));


app.use('/users', userRoutes);
app.use('/workouts', workoutRoutes);


app.use(auth.errorHandler); 

const PORT = process.env.PORT || 3000;
if(require.main === module) {
    app.listen(PORT, () => console.log(`API is now online on port ${PORT}`)); 
};

module.exports = {app, mongoose};