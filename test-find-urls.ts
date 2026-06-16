import fetch from "node-fetch";

async function run() {
  const url = `https://hom.guildwars2.com/`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  
  // Find all URLs starting with http or https or double slash //
  const regex = /https?:\/\/[^\s"'()]+/g;
  const matches = html.match(regex);
  if (matches) {
    const unique = Array.from(new Set(matches));
    console.log("Unique URLs in HTML:");
    unique.forEach((u) => console.log(u));
  } else {
    console.log("No URLs found.");
  }
}

run();
