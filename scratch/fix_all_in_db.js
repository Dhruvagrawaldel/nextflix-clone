const fs = require('fs');

const replacements = {
  wednesday: {
    poster: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg',
    banner: 'https://image.tmdb.org/t/p/original/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg'
  },
  rrr: {
    poster: 'https://image.tmdb.org/t/p/w500/wE0I6efAW4cDDmZQWtwZMOW44EJ.jpg',
    banner: 'https://image.tmdb.org/t/p/original/i0Y0wP8H6SRgjr6QmuwbtQbS24D.jpg'
  },
  jawan: {
    poster: 'https://image.tmdb.org/t/p/w500/jFt1gS4BGHlK8xt76Y81Alp4dbt.jpg',
    banner: 'https://image.tmdb.org/t/p/original/5LtSjMNw6j3LkG29Oa4O0iY5U8.jpg'
  },
  animal: {
    poster: 'https://image.tmdb.org/t/p/w500/hr9rjR3J0xBBKmlJ4n3gHId9ccx.jpg',
    banner: 'https://image.tmdb.org/t/p/original/lprsAHkwMxk2iC6VZxNmV0H7g1t.jpg'
  },
  'the-last-of-us': {
    poster: 'https://image.tmdb.org/t/p/w500/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg',
    banner: 'https://image.tmdb.org/t/p/original/lY2DhbA7Hy44fAKddr06UrXWWaQ.jpg'
  },
  loki: {
    poster: 'https://image.tmdb.org/t/p/w500/kEl2t3OhXc3Zb9FBh1AuYzRTgZp.jpg',
    banner: 'https://image.tmdb.org/t/p/original/q3jHCb4dMfYF6ojikKuHd6LscxC.jpg'
  },
  shogun: {
    poster: 'https://image.tmdb.org/t/p/w500/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg',
    banner: 'https://image.tmdb.org/t/p/original/bwSmgmd90hCWwqOKQYTEraeOZhJ.jpg'
  },
  'money-heist': {
    poster: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg',
    banner: 'https://image.tmdb.org/t/p/original/xGexTKCJDkl12dTW4YCBDXWb1AD.jpg'
  },
  'better-call-saul': {
    poster: 'https://image.tmdb.org/t/p/w500/fC2HDm5t0kHl7mTm7jxMR31b7by.jpg',
    banner: 'https://image.tmdb.org/t/p/original/rfxryDIv8huejujg4JueDJx8zCz.jpg'
  },
  mirzapur: {
    poster: 'https://image.tmdb.org/t/p/w500/1rxLUFVrtTo82OxhbDXJDiJVkwL.jpg',
    banner: 'https://image.tmdb.org/t/p/original/3dV7pWAdwIPKR2lMIACMfObXdgK.jpg'
  },
  arcane: {
    poster: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg',
    banner: 'https://image.tmdb.org/t/p/original/5cvnxEHT3e39DvT6ARw4GNCFrB0.jpg'
  }
};

let content = fs.readFileSync('src/data/movies.ts', 'utf8');

// Replace wrong poster URLs in content
content = content.replace(/id:\s*"([^"]+)",[\s\S]*?posterUrl:\s*"([^"]+)"/g, (match, id, oldPoster) => {
  if (replacements[id]) {
    console.log(`Replacing poster for ${id}: ${oldPoster} -> ${replacements[id].poster}`);
    return match.replace(oldPoster, replacements[id].poster);
  }
  return match;
});

// Also replace wrong banner URLs
content = content.replace(/id:\s*"([^"]+)",[\s\S]*?bannerUrl:\s*"([^"]+)"/g, (match, id, oldBanner) => {
  if (replacements[id] && replacements[id].banner) {
    return match.replace(oldBanner, replacements[id].banner);
  }
  return match;
});

fs.writeFileSync('src/data/movies.ts', content, 'utf8');
console.log('src/data/movies.ts updated successfully.');
