import fs from 'fs';
import path from 'path';
import https from 'https';

const ASSETS_DIR = path.join(process.cwd(), 'public', 'assets');
if (!fs.existsSync(ASSETS_DIR)) {
  fs.mkdirSync(ASSETS_DIR, { recursive: true });
}

function downloadImage(url: string, filename: string): Promise<void> {
  return new Promise((resolve, reject) => {
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadImage(response.headers.location!, filename).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${url}' (${response.statusCode})`));
        return;
      }
      const filePath = path.join(ASSETS_DIR, filename);
      const file = fs.createWriteStream(filePath);
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(path.join(ASSETS_DIR, filename), () => reject(err));
    });
  });
}

async function main() {
  const contentPath = path.join(process.cwd(), 'src', 'data', 'content.ts');
  let content = fs.readFileSync(contentPath, 'utf8');

  // We will match the items array, extract the URL, download it, and replace it.
  const regex = /id:\s*(\d+)[\s\S]*?category:\s*"([^"]+)"[\s\S]*?image:\s*"((?:https:\/\/images\.unsplash\.com)[^"]+)"/g;
  
  let match;
  let matches = [];
  while ((match = regex.exec(content)) !== null) {
      matches.push({
          fullMatch: match[0],
          id: parseInt(match[1]),
          category: match[2],
          url: match[3]
      });
  }

  // Count items per category
  const categoryCounts: Record<string, number> = {};

  for (const item of matches) {
      if (!categoryCounts[item.category]) categoryCounts[item.category] = 0;
      categoryCounts[item.category]++;
      
      const fileName = `${item.category}-${categoryCounts[item.category]}.webp`;
      
      // Force webp if not in URL
      let downloadUrl = item.url;
      if (!downloadUrl.includes('fm=webp')) {
          downloadUrl += downloadUrl.includes('?') ? '&fm=webp' : '?fm=webp';
      }

      console.log(`Downloading ${fileName}...`);
      try {
          await downloadImage(downloadUrl, fileName);
          // Replace in content
          content = content.replace(item.url, `/assets/${fileName}`);
      } catch (err) {
          console.error(`Error downloading ${fileName}:`, err);
      }
  }

  fs.writeFileSync(contentPath, content, 'utf8');
  console.log('All done! content.ts updated.');
}

main().catch(console.error);
