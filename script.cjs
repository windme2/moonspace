const fs = require('fs');
const path = require('path');
const https = require('https');

const dirPrefix = '.';
const files = [
  'src/components/home/Hero.tsx',
  'src/components/home/AboutUs.tsx',
  'src/components/home/Transformations.tsx',
  'src/components/home/BeforeAfterSlider.tsx',
  'src/components/home/ClientStories.tsx',
  'src/components/layout/ConsultModal.tsx',
  'src/data/content.ts'
];

async function run() {
  const publicAssetsDir = path.join(__dirname, 'public/assets');
  if (!fs.existsSync(publicAssetsDir)) {
    fs.mkdirSync(publicAssetsDir, { recursive: true });
  }

  let imgCounter = 1;
  const urlMap = new Map();
  const promises = [];

  for (const file of files) {
    const filePath = path.join(__dirname, dirPrefix, file);
    if (!fs.existsSync(filePath)) continue;

    let content = fs.readFileSync(filePath, 'utf8');
    const regex = /https:\/\/images\.unsplash\.com\/[^"'\s\)\`\{\}]+/g;
    
    const matches = content.match(regex) || [];
    if (matches.length === 0) continue;

    for (const fullUrl of matches) {
      if (!urlMap.has(fullUrl)) {
        const newFilename = `image-${imgCounter++}.webp`;
        urlMap.set(fullUrl, newFilename);
        
        const dest = path.join(publicAssetsDir, newFilename);
        console.log(`Downloading ${fullUrl} to ${newFilename}`);
        const webpUrl = fullUrl.includes('?') ? fullUrl + '&fm=webp' : fullUrl + '?fm=webp';
        
        promises.push(
          new Promise((resolve, reject) => {
            const req = https.get(webpUrl, (res) => {
              if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                 https.get(res.headers.location, (redirRes) => {
                   const fileStream = fs.createWriteStream(dest);
                   redirRes.pipe(fileStream);
                   fileStream.on('finish', () => resolve());
                 }).on('error', reject);
                 return;
              }
              const fileStream = fs.createWriteStream(dest);
              res.pipe(fileStream);
              fileStream.on('finish', () => resolve());
            }).on('error', reject);
          })
        );
      }
    }

    let modified = false;
    for (const [oldUrl, newFilename] of urlMap.entries()) {
      const newUrl = `/assets/${newFilename}`;
      if (content.includes(oldUrl)) {
        content = content.replace(new RegExp(oldUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newUrl);
        modified = true;
      }
    }
    
    if (modified) {
      fs.writeFileSync(filePath, content, 'utf8');
      console.log(`Replaced URLs in ${file}`);
    }
  }
  
  await Promise.all(promises);
  console.log('Done downloading images and replacing URLs!');
}
run();
