import express from 'express';
import { port } from './config.js';
import cors from 'cors';
import mainRouter from './routes/main.route.js';

const app = express();
app.use(cors());

app.use('/api', mainRouter);

app.listen(port, () => {
    console.log(`Backend start ${port}`);
})