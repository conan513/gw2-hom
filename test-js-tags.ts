import fetch from "node-fetch";

async function run() {
  const url = `https://hom.guildwars2.com/`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  
  const lines = html.split("\n");
  console.log("--- Scripts in index page ---");
  lines.forEach((line) => {
    if (line.includes("<script") || line.includes("src=")) {
      console.log(line.trim());
    }
  });
}

run();
