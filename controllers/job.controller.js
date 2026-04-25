import { JobService } from '../services/job.service.js';

export async function createJob(req, res, next) {
  try {
    const job = await JobService.create(req.body, req.user.id);
    res.status(201).json(job);
  } catch (err) {
    next(err);
  }
}

export async function listJobs(req, res, next) {
  try {
    const jobs = await JobService.list(req.query.city);
    res.json(jobs);
  } catch (err) {
    next(err);
  }
}