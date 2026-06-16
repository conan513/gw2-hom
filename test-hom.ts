import fetch from "node-fetch";

async function test() {
  const names = ["Prince Rurik", "Maledict The Great"];
  for (const name of names) {
    const url = `https://hom.guildwars2.com/en/api/data.json?name=${encodeURIComponent(name)}`;
    console.log(`\n--- Fetching ${name} from: ${url} ---`);
    try {
      const response = await fetch(url, {
        headers: {
          "Accept": "application/json",
          "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
        }
      });
      console.log(`Status: ${response.status}`);
      const text = await response.text();
      console.log(`Raw Response (first 1000 chars): ${text.substring(0, 1000)}`);
    } catch (err: any) {
      console.error(`Error: ${err.message}`);
    }
  }
}

test();
