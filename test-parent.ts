import fetch from "node-fetch";

async function run() {
  const name = "Maledict The Great";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  
  const matchIndex = html.indexOf('"title": "Devotion"');
  if (matchIndex !== -1) {
    console.log(html.substring(matchIndex - 1000, matchIndex + 1000));
  }
}

run();
