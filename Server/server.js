const express = require('express');
const connectDB = require('./components/config/dbConnect');
const cors = require('cors');

const userRouter = require('./components/router/userRouter');

const app = express();

// Middleware
app.use(express.json());
app.use(cors({ origin: true }));

// User routes
app.use('/api/users', userRouter);

// GET Request
app.get('/', (request, response) => {
    response.status(200).send('Hello! Student Request Successful!');
});

// POST Request
app.post('/greetings', (request, response) => {

    const { name, course, section } = request.body;

    const message = `Hello ${name}, welcome to the ${course} course, section ${section}!`;

    console.log('STUDENT INFORMATION');
    console.log('Name:', name);
    console.log('Course:', course);
    console.log('Section:', section);
    console.log('Message:', message);

    response.status(200).json({
        name,
        course,
        section,
        message
    });
});

// Start Server
const startServer = async () => {
    await connectDB();

    app.listen(8000, () => {
        console.log('Server running on port: 8000');
    });
};

startServer();
