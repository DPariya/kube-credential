import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db';
import routes from './routes';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());
app.use('/api', routes);

app.get('/', (_req, res) => res.send('Kube Credential Verification Service running'));

connectDB();

app.listen(PORT, () => console.log(`Verification Service running on port ${PORT}`));
