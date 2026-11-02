const fs = require('fs');

async function checkUrl(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.status;
  } catch (e) {
    return 0;
  }
}

async function run() {
  const content = fs.readFileSync('src/data/movies.ts', 'utf8');
  // Match each object block in MOVIES_DATABASE
  const idRegex = /id:\s*"([^"]+)",\s*tmdbId:\s*([0-9]+),\s*title:\s*"([^"]+)"/g;
  let m;
  const list = [];
  while ((m = idRegex.exec(content)) !== null) {
    // find posterUrl after this index
    const sub = content.slice(m.index, m.index + 1200);
    const posterMatch = sub.match(/posterUrl:\s*"([^"]+)"/);
    if (posterMatch) {
      list.push({
        id: m[1],
        tmdbId: m[2],
        title: m[3],
        poster: posterMatch[1]
      });
    }
  }

  console.log(`Found total ${list.length} movie entries in DB.`);
  const broken = [];
  for (const item of list) {
    const status = await checkUrl(item.poster);
    if (status !== 200) {
      console.log(`BROKEN (${status}): [${item.id}] ${item.title} -> ${item.poster}`);
      broken.push(item);
    }
  }
  console.log(`Total broken: ${broken.length} of ${list.length}`);
}

run();
