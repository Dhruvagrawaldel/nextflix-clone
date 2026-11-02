const fs = require('fs');

const brokenIds = [
  { id: 'wednesday', tmdb: 119051, type: 'tv', title: 'Wednesday' },
  { id: 'rrr', tmdb: 579974, type: 'movie', title: 'RRR' },
  { id: 'jawan', tmdb: 872906, type: 'movie', title: 'Jawan' },
  { id: 'animal', tmdb: 781732, type: 'movie', title: 'Animal' },
  { id: 'the-last-of-us', tmdb: 100088, type: 'tv', title: 'The Last of Us' },
  { id: 'loki', tmdb: 84958, type: 'tv', title: 'Loki' },
  { id: 'shogun', tmdb: 126308, type: 'tv', title: 'Shōgun' },
  { id: 'money-heist', tmdb: 71446, type: 'tv', title: 'Money Heist' },
  { id: 'better-call-saul', tmdb: 60059, type: 'tv', title: 'Better Call Saul' },
  { id: 'mirzapur', tmdb: 83584, type: 'tv', title: 'Mirzapur' },
  { id: 'arcane', tmdb: 94605, type: 'tv', title: 'Arcane' },
];

async function checkUrl(url) {
  try {
    const res = await fetch(url, { method: 'HEAD' });
    return res.status === 200;
  } catch (e) {
    return false;
  }
}

async function findWorkingPoster(item) {
  try {
    const res = await fetch(`https://nxsha.screenscape.me/api/search?q=${encodeURIComponent(item.title)}`, {
      headers: { 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0' }
    });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data.results)) {
        const found = data.results.find(r => r.id === item.tmdb) || data.results[0];
        if (found && found.poster_path) {
          const testUrl = `https://image.tmdb.org/t/p/w500${found.poster_path}`;
          const isGood = await checkUrl(testUrl);
          if (isGood) {
            return {
              poster: testUrl,
              banner: found.backdrop_path ? `https://image.tmdb.org/t/p/original${found.backdrop_path}` : undefined
            };
          }
        }
      }
    }
  } catch (e) {
    console.error(`Error searching for ${item.title}:`, e.message);
  }
  return null;
}

async function run() {
  for (const item of brokenIds) {
    const res = await findWorkingPoster(item);
    console.log(item.id, '->', res);
  }
}

run();
