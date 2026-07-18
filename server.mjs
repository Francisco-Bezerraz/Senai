import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildQuestionPrompt, parseInstitutionName } from './src/utils.js';
import { DEEPSEEK_API_ENDPOINT, buildDeepSeekProxyPayload } from './src/deepseekProxyUtils.js';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const deepseekKey = process.env.DEEPSEEK_API_KEY;

if (!deepseekKey) {
  console.error('Missing DEEPSEEK_API_KEY in environment');
  process.exit(1);
}

app.use(cors({ origin: ['http://127.0.0.1:5500', 'http://localhost:5500', 'http://127.0.0.1:3000', 'http://localhost:3000'] }));
app.use(express.json());

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const staticRoot = path.resolve(__dirname);
app.use(express.static(staticRoot));

app.get('/', (req, res) => {
  res.sendFile(path.join(staticRoot, 'index.html'));
});

app.post('/api/questoes', async (req, res) => {
  const { institutionUrl } = req.body;

  if (!institutionUrl) {
    return res.status(400).json({ error: 'institutionUrl is required' });
  }

  const institution = parseInstitutionName(institutionUrl);
  const prompt = buildGeminiPrompt(institution);

  try {
    const response = await fetch(DEEPSEEK_API_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${deepseekKey}`
      },
      body: JSON.stringify(buildDeepSeekProxyPayload(prompt))
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('DeepSeek API error', data);
      return res.status(response.status).json({ error: data });
    }

    return res.json(data);
  } catch (error) {
    console.error('DeepSeek proxy error', error);
    return res.status(500).json({ error: 'DeepSeek proxy error' });
  }
});

app.listen(port, () => {
  console.log(`Backend DeepSeek proxy listening on http://127.0.0.1:${port}`);
});
