import express from 'express';
import { port } from './config.js';
import cors from 'cors';
import mainRouter from './routes/main.route.js';
import citizensRouter from './routes/citizens.route.js';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', mainRouter);
app.use('/api', citizensRouter);

app.listen(port, () => {
    console.log(`Backend start ${port}`);
})