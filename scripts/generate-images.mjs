/**
 * Generate landing page images using Black Forest Labs FLUX API.
 * Reads BFL key from ../important.env or BFL_KEY env var.
 * Images saved to /public/images/
 */

import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT_DIR = join(__dirname, '..', 'public', 'images');
const ENV_FILE = join(__dirname, '..', '..', 'important.env');

if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });

// Read key from important.env or env var
let BFL_KEY = process.env.BFL_KEY || '';
if (!BFL_KEY && existsSync(ENV_FILE)) {
  const content = readFileSync(ENV_FILE, 'utf-8').trim();
  // File may just contain the key directly, or KEY=value format
  if (content.includes('=')) {
    for (const line of content.split('\n')) {
      const [k, v] = line.split('=');
      if (k && v) process.env[k.trim()] = v.trim();
    }
    BFL_KEY = process.env.BFL_KEY || process.env.BFL_API_KEY || process.env.FLUX_API || content.trim();
  } else {
    BFL_KEY = content;
  }
}

if (!BFL_KEY) {
  console.error('Error: No BFL API key found. Set BFL_KEY env var or add to important.env');
  process.exit(1);
}

console.log(`Using BFL key: ${BFL_KEY.slice(0, 8)}...${BFL_KEY.slice(-4)}`);

// ─── Image configs ───────────────────────────────────────────────

const IMAGES = [
  {
    name: 'hero-abstract',
    prompt: 'Abstract dark futuristic digital landscape, black and silver monochrome color palette only, subtle metallic reflections, flowing data streams visualized as thin silver lines on deep black background, hints of brushed chrome surfaces catching light, cinematic wide angle shot, ultra high quality, photorealistic rendering, volumetric lighting from above, absolutely no text no words no letters, no people, minimal and elegant, premium luxury aesthetic',
    width: 1920,
    height: 1080,
  },
  {
    name: 'capabilities-grid',
    prompt: 'Abstract geometric pattern of softly glowing interconnected hexagonal nodes floating on pure black background, silver and chrome metallic finish on each node, faint white light emanating from connection points, representing a sophisticated financial network, minimal ultra clean design, dark monochrome black and silver only, absolutely no text no words, ultra detailed render, premium luxury feel',
    width: 1920,
    height: 1080,
  },
  {
    name: 'infra-solana',
    prompt: 'Abstract artistic visualization of a high speed data network, dark background with translucent silver crystalline layers, parallel streams of luminous data flowing at high velocity through geometric crystalline tunnels, monochrome black silver chrome color palette only, cinematic depth of field, ultra premium quality, absolutely no text no words no logos no letters, atmospheric and elegant',
    width: 1440,
    height: 1080,
  },
  {
    name: 'cta-glow',
    prompt: 'Minimal abstract composition, single soft ethereal white light source glowing in the center of a pure black void, subtle chrome reflections radiating softly outward from the light, elegant and premium atmosphere, black and silver monochrome only, ultra clean composition, absolutely no text no words no objects, atmospheric cinematic quality, luxury aesthetic',
    width: 1920,
    height: 1080,
  },
];

// ─── API helpers ─────────────────────────────────────────────────

const API_BASE = 'https://api.bfl.ai/v1';
const HEADERS = {
  'accept': 'application/json',
  'x-key': BFL_KEY,
  'Content-Type': 'application/json',
};

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function generateImage(config) {
  console.log(`\n[${config.name}] Submitting generation request...`);

  // Step 1: Submit generation request
  const genResponse = await fetch(`${API_BASE}/flux-2-pro-preview`, {
    method: 'POST',
    headers: HEADERS,
    body: JSON.stringify({
      prompt: config.prompt,
      width: config.width,
      height: config.height,
    }),
  });

  if (!genResponse.ok) {
    const err = await genResponse.text();
    console.error(`  Submit failed (${genResponse.status}): ${err}`);
    return false;
  }

  const genData = await genResponse.json();
  const pollingUrl = genData.polling_url;
  const requestId = genData.id;
  console.log(`  Request ID: ${requestId}`);
  console.log(`  Polling: ${pollingUrl}`);

  // Step 2: Poll until ready
  let attempts = 0;
  const maxAttempts = 60; // 2 minutes max

  while (attempts < maxAttempts) {
    attempts++;
    await sleep(2000);

    const pollResponse = await fetch(pollingUrl, {
      headers: { 'accept': 'application/json', 'x-key': BFL_KEY },
    });

    if (!pollResponse.ok) {
      console.error(`  Poll failed (${pollResponse.status})`);
      continue;
    }

    const pollData = await pollResponse.json();
    const status = pollData.status;

    if (status === 'Ready') {
      const imageUrl = pollData.result?.sample;
      if (!imageUrl) {
        console.error(`  Ready but no image URL:`, JSON.stringify(pollData).slice(0, 300));
        return false;
      }

      console.log(`  Status: Ready (${attempts * 2}s)`);
      console.log(`  Downloading image...`);

      const imgResponse = await fetch(imageUrl);
      const buffer = Buffer.from(await imgResponse.arrayBuffer());
      const ext = imageUrl.includes('.png') ? 'png' : 'jpg';
      const outPath = join(OUT_DIR, `${config.name}.${ext}`);
      writeFileSync(outPath, buffer);
      console.log(`  Saved: ${outPath} (${(buffer.length / 1024).toFixed(0)}KB)`);
      return true;
    }

    if (status === 'Error') {
      console.error(`  Generation failed:`, JSON.stringify(pollData).slice(0, 300));
      return false;
    }

    // Still processing
    process.stdout.write(`  Polling... (${status}, ${attempts * 2}s)\r`);
  }

  console.error(`  Timed out after ${maxAttempts * 2}s`);
  return false;
}

// ─── Main ────────────────────────────────────────────────────────

async function main() {
  console.log(`\nGenerating ${IMAGES.length} images using FLUX 2 Pro via Black Forest Labs API`);
  console.log(`Output: ${OUT_DIR}\n`);

  let success = 0;
  for (const img of IMAGES) {
    try {
      const ok = await generateImage(img);
      if (ok) success++;
    } catch (err) {
      console.error(`  Error: ${err.message}`);
    }
  }

  console.log(`\nComplete: ${success}/${IMAGES.length} images generated.`);
  if (success > 0) {
    console.log('Restart dev server to see them on the landing page.');
  }
}

main();
