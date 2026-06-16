import fetch from "node-fetch";

async function run() {
  const name = "Vorn Frostbrand";
  const url = `https://hom.guildwars2.com/en/api/data/?name=${encodeURIComponent(name)}`;
  console.log(`Fetching from: ${url}`);
  
  try {
    const res = await fetch(url, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
      }
    });
    console.log("Status:", res.status);
    const text = await res.text();
    console.log("Response text (first 500 chars):", text.substring(0, 500));
    if (res.ok) {
      const json = JSON.parse(text);
      console.log("SUCCESS! Parsed JSON total points:", json.points);
    }
  } catch (err: any) {
    console.error("Failed:", err.message);
  }
}

run();
