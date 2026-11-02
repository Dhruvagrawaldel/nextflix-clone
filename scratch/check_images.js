const fs = require('fs');

async function testUrl(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.status;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const content = fs.readFileSync('src/data/movies.ts', 'utf8');
  const regex = /id:\s*"([^"]+)",\s*tmdbId:\s*([0-9]+)[^}]+?title:\s*"([^"]+)"[^}]+?bannerUrl:\s*"([^"]+)"[^}]+?posterUrl:\s*"([^"]+)"/gs;
  let match;
  const items = [];
  while ((match = regex.exec(content)) !== null) {
    items.push({
      id: match[1],
      tmdbId: match[2],
      title: match[3],
      banner: match[4],
      poster: match[5],
      fullMatch: match[0]
    });
  }

  console.log(`Found ${items.length} items`);
  const broken = [];
  for (const item of items) {
    const posterStatus = await testUrl(item.poster);
    if (posterStatus !== 200) {
      console.log(`BROKEN POSTER (${posterStatus}): [${item.id}] ${item.title} -> ${item.poster}`);
      broken.push(item);
    }
  }
  console.log(`Total broken posters: ${broken.length}`);
}

run();
