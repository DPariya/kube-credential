import { Router } from 'express';
import { verifyCredential } from './controller';

const router = Router();

router.post('/verify', verifyCredential);

export default router;
