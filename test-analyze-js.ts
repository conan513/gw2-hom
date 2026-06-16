import fetch from "node-fetch";

async function run() {
  const url = "https://2hom.staticwars.com/combo/_/js/_config.d87bfc0d.js&/js/bootstrap.ba1bf3fe.js";
  const res = await fetch(url);
  const js = await res.text();
  
  console.log("JS file length:", js.length);
  
  // Look for any API paths or endpoints
  // Find strings like "/api" or "/data" or "ajax" or similar
  const regexes = [
    /"\/[a-zA-Z0-9_\/]*api[a-zA-Z0-9_\/]*"/g,
    /url\s*:\s*["'][^"']*["']/g,
    /data\s*\+\s*["'][^"']*["']/g,
    /["']\/[a-zA-Z0-9_\/]*data[a-zA-Z0-9_\/]*["']/g,
    /get\([^)]*\)/g
  ];
  
  regexes.forEach((regex, index) => {
    console.log(`\n--- Matches for regex ${index}: ${regex} ---`);
    const matches = js.match(regex);
    if (matches) {
      console.log(matches.slice(0, 15));
    } else {
      console.log("No matches");
    }
  });

  // Let's print occurrences of "api" with context (50 chars before and after)
  let idx = 0;
  console.log("\n--- 'api' context ---");
  while ((idx = js.indexOf("api", idx)) !== -1) {
    console.log(js.substring(idx - 100, idx + 100));
    idx += 5;
    if (idx > js.length / 2) {
      console.log("...truncated search...");
      break;
    }
  }
}

run();
