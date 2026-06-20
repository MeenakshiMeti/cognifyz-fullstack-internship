const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// =========================================================
// 1. MIDDLEWARE: custom logging (task requirement)
// =========================================================
function requestLogger(req, res, next) {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
}
app.use(requestLogger);
// express.json() above is the "body parsing" middleware requirement

// =========================================================
// 2. BACKGROUND JOB QUEUE (simulates Redis/Bull-style processing)
// =========================================================
class JobQueue {
  constructor() {
    this.jobs = new Map();
    this.queue = [];
    this.processing = false;
    this.nextId = 1;
  }

  enqueue(payload) {
    const id = this.nextId++;
    const job = { id, status: 'queued', payload, result: null, createdAt: new Date() };
    this.jobs.set(id, job);
    this.queue.push(id);
    this.processNext();
    return job;
  }

  async processNext() {
    if (this.processing || this.queue.length === 0) return;
    this.processing = true;

    const id = this.queue.shift();
    const job = this.jobs.get(id);
    job.status = 'processing';
    console.log(`⚙️  Processing job #${id}...`);

    // Simulate a slow background task (e.g. generating a report, sending emails)
    await new Promise(resolve => setTimeout(resolve, 4000));

    job.status = 'completed';
    job.result = `Report for "${job.payload.title}" generated with ${job.payload.rows} rows.`;
    job.completedAt = new Date();
    console.log(`✅ Job #${id} completed.`);

    this.processing = false;
    this.processNext(); // pick up the next queued job, if any
  }

  getJob(id) {
    return this.jobs.get(Number(id));
  }
}

const jobQueue = new JobQueue();

// Enqueue a new background job
app.post('/api/jobs', (req, res) => {
  const { title, rows } = req.body;
  if (!title) {
    return res.status(400).json({ error: 'title is required' });
  }
  const job = jobQueue.enqueue({ title, rows: rows || 100 });
  res.status(202).json({ message: 'Job queued', jobId: job.id, status: job.status });
});

// Check job status (poll this until status is "completed")
app.get('/api/jobs/:id', (req, res) => {
  const job = jobQueue.getJob(req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

// =========================================================
// 3. SERVER-SIDE CACHING (simulates Redis cache layer)
// =========================================================
const cache = new Map();
const CACHE_TTL_MS = 15000; // 15 seconds, short so it's easy to demo

function cacheMiddleware(req, res, next) {
  const key = req.originalUrl;
  const cached = cache.get(key);

  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    console.log(`🟢 CACHE HIT for ${key}`);
    return res.json({ ...cached.data, cached: true });
  }

  console.log(`🔴 CACHE MISS for ${key}`);
  res.sendJSONAndCache = (data) => {
    cache.set(key, { data, timestamp: Date.now() });
    res.json({ ...data, cached: false });
  };
  next();
}

// Simulates an expensive operation (e.g. a slow DB query or external API call)
app.get('/api/stats', cacheMiddleware, async (req, res) => {
  await new Promise(resolve => setTimeout(resolve, 1500)); // simulate slow computation
  const data = {
    totalUsers: Math.floor(Math.random() * 1000),
    totalNotes: Math.floor(Math.random() * 5000),
    generatedAt: new Date().toISOString()
  };
  res.sendJSONAndCache(data);
});

app.listen(PORT, () => {
  console.log(`Task 8 server running at http://localhost:${PORT}`);
});