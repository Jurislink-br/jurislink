import express from 'express';
import { register, login } from '../controllers/auth.controller.js';
import { createJob, listJobs } from '../controllers/job.controller.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

router.post('/auth/register', register);
router.post('/auth/login', login);

router.post('/jobs', auth, createJob);
router.get('/jobs', listJobs);

export default router;