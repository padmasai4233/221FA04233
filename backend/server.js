import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import connectDB from "./config/db.js";
import urlRoutes from './routes/urlRoutes.js';
import { handleRedirect } from './controllers/urlController.js';

const PORT = process.env.PORT || 5000;

await connectDB();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => res.json({ ok: true }));

app.use('/api/urls', urlRoutes);

app.get('/:code', handleRedirect);

app.use((req, res) => res.status(404).json({ error: 'Page Not found' }));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
