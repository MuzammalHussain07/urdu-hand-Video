\
// server/index.js
// Minimal demo server: accepts an audio upload and creates a simple MP4 with the audio attached.
// Note: This demo creates a plain white video and attaches your uploaded audio so you can test the pipeline.
// Requirements: Node.js + ffmpeg installed on your machine.
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 4000;

const upload = multer({ dest: 'uploads/' });
const jobs = {};

app.use(express.json());
// serve client static files (client folder is sibling of server)
app.use(express.static(path.join(__dirname, '..', 'client')));
// serve generated output
app.use('/out', express.static(path.join(__dirname, 'out')));

app.post('/api/upload', upload.single('audio'), (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  const jobId = 'job_' + Date.now();
  jobs[jobId] = { status: 'uploaded', progress: 0 };

  const workDir = path.join(__dirname, 'jobs', jobId);
  fs.mkdirSync(workDir, { recursive: true });
  const savedAudio = path.join(workDir, req.file.originalname);
  fs.renameSync(req.file.path, savedAudio);

  // optional transcript from client (not required for this demo)
  const transcript = req.body.transcript || '';

  // start processing (non-blocking)
  processJob(jobId, savedAudio, transcript, workDir).catch(err => {
    console.error('Job failed', err);
    jobs[jobId].status = 'error';
    jobs[jobId].error = String(err);
  });

  res.json({ jobId });
});

app.get('/api/status/:jobId', (req, res) => {
  const job = jobs[req.params.jobId];
  if (!job) return res.status(404).json({ error: 'job not found' });
  res.json(job);
});

function getAudioDuration(filePath) {
  try {
    const out = execSync(`ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${filePath}"`).toString().trim();
    const d = parseFloat(out);
    if (isNaN(d) || d <= 0) return 5;
    return Math.max(1, Math.round(d));
  } catch (e) {
    console.warn('ffprobe failed, default duration 5s', e && e.message);
    return 5;
  }
}

async function processJob(jobId, audioPath, transcript, workDir) {
  jobs[jobId].status = 'processing';
  jobs[jobId].progress = 10;

  // get audio duration
  const duration = getAudioDuration(audioPath);
  jobs[jobId].progress = 30;

  // Create a simple plain-color video of the same duration
  const outDir = path.join(__dirname, 'out');
  fs.mkdirSync(outDir, { recursive: true });
  const tempVideo = path.join(workDir, 'temp_video.mp4');
  const outFile = path.join(outDir, `${jobId}.mp4`);

  // generate plain white video of required duration
  // note: this uses ffmpeg color source; ensure ffmpeg is installed and in PATH
  const cmd1 = `ffmpeg -y -f lavfi -i color=c=white:s=1280x720:d=${duration} -c:v libx264 -t ${duration} -pix_fmt yuv420p "${tempVideo}"`;
  console.log('RUN', cmd1);
  execSync(cmd1, { stdio: 'inherit' });

  // attach audio to the generated video (shortest to avoid extra silence)
  const cmd2 = `ffmpeg -y -i "${tempVideo}" -i "${audioPath}" -c:v copy -c:a aac -map 0:v:0 -map 1:a:0 -shortest "${outFile}"`;
  console.log('RUN', cmd2);
  execSync(cmd2, { stdio: 'inherit' });

  // job done
  jobs[jobId].status = 'done';
  jobs[jobId].progress = 100;
  jobs[jobId].output = `/out/${jobId}.mp4`;
  console.log('Job done:', jobId, 'output:', jobs[jobId].output);
}

app.listen(port, () => console.log('Server listening on http://localhost:' + port));
