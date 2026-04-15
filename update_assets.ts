import fs from 'fs';
import { execSync } from 'child_process';
import path from 'path';

let content = fs.readFileSync('src/data/content.ts', 'utf-8');
const regex = /https:\/\/images\.unsplash\.com\/[^"'\s\)\`\{\}]+/g;
const matches = content.match(regex) || [];

let counter = 1;
const assetsDir = path.join(process.cwd(), 'public/assets');

for (const url of matches) {
  // Let's just blindly use our sequence but append a random string so we don't overwrite others if they are new,
  // or simply download to a new unique name and replace.
  const filename = `decoration-${counter++}.webp`;
  const dest = path.join(assetsDir, filename);
  const webpUrl = url.includes('?') ? url + '&fm=webp' : url + '?fm=webp';
  
  try {
    console.log(`Downloading ${url} to ${filename}...`);
    execSync(`curl -s -L "${webpUrl}" -o "${dest}"`);
    content = content.replace(url, `/assets/${filename}`);
  } catch (e) {}
}

fs.writeFileSync('src/data/content.ts', content, 'utf-8');
console.log('Done!');
