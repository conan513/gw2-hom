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
  
  // Let's print out 200 characters before and after every occurrence of "total" in the JSON-like area
  let index = 0;
  while ((index = html.indexOf('"total"', index)) !== -1) {
    console.log(`\n--- Match at index ${index} ---`);
    console.log(html.substring(index - 100, index + 300));
    index += 7;
  }
}

run();
