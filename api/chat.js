import express from 'express';
import chatRouter from '../server/chat.routes.js';

const app = express();
app.use(express.json());
app.use('/api', chatRouter);

export default app;