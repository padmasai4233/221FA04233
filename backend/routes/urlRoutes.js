import { Router } from 'express';
import { createBatch } from '../controllers/urlController.js';

const router = Router();

router.post('/', createBatch);

export default router;
