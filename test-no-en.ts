import fetch from "node-fetch";

async function run() {
  const name = "Prince Rurik";
  const urls = [
    `https://hom.guildwars2.com/api/data?name=${encodeURIComponent(name)}`,
    `https://hom.guildwars2.com/api/data.json?name=${encodeURIComponent(name)}`,
    `https://hom.guildwars2.com/api/data/?name=${encodeURIComponent(name)}`,
    `https://hom.guildwars2.com/api?name=${encodeURIComponent(name)}`
  ];
  
  for (const url of urls) {
    console.log(`\n--- Fetching from: ${url} ---`);
    try {
      const res = await fetch(url, {
        headers: {
          "Accept": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
        }
      });
      console.log("Status:", res.status);
      const text = await res.text();
      console.log("Response text (first 300 chars):", text.substring(0, 300));
    } catch (err: any) {
      console.error("Failed:", err.message);
    }
  }
}

run();
