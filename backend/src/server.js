import express from 'express'
import connectDB from './config/db.js';
import seedUsers from './config/seed.js';
import router from './routes/user.route.js';
import { notFound, errorHandler } from './middlewaeres/error.middleware.js';

const app = express();

const port = process.env.PORT || 8000

app.use(express.json());

app.use('/api/users', router);

app.use(notFound);
app.use(errorHandler);

const start = async () => {
    try {
        await connectDB();
        await seedUsers();
        app.listen(port, () => console.log(`Server is running on ${port}`));
    } catch (error) {
        console.error('Server startup error:', error.message);
        process.exit(1);
    }
};

start();
