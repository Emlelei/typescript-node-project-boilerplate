import express from 'express';
import { Request, Response } from 'express';

const app = express();

app.use(express.json());

app.get('/', (_req, res) => {
    return res.send('Hello TypeScript + Express!');
});

app.get('/health', (req: Request, res: Response) => {
    return res.send(200);
});

export default app;
