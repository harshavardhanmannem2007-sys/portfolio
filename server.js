import 'dotenv/config';
import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3050;

app.disable('x-powered-by');

app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  next();
});

// Block private server/env/script/repo metadata files from direct HTTP access
app.use((req, res, next) => {
  const blocked = /^\/(\.env|\.git|server\.js|scripts\/|package(-lock)?\.json|netlify\.toml|README\.md)/i;
  if (blocked.test(req.path)) {
    return res.status(404).end();
  }
  return next();
});

app.get('/resume', (_req, res) => {
  res.sendFile(path.join(__dirname, 'resume.html'));
});

app.use(express.static(__dirname, { extensions: ['html'] }));

app.listen(PORT, () => {
  console.log(`Portfolio server running at http://localhost:${PORT}`);
});
