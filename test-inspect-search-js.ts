import fetch from "node-fetch";

async function run() {
  const url = "https://2hom.staticwars.com/combo/_/js/character-search.5d64adc9.js";
  const res = await fetch(url);
  const js = await res.text();
  console.log("=== character-search.5d64adc9.js ===");
  console.log("Length:", js.length);
  
  // Find matches of URL, HTTP, or paths
  const matches = js.match(/"[^"]*\/[^"]*"/g) || js.match(/'[^']*\/[^']*'/g);
  console.log("String literals containing slashes:");
  if (matches) {
    console.log(Array.from(new Set(matches)).slice(0, 30));
  }
  
  // Print words near "api" or "url" or "data"
  let idx = 0;
  while ((idx = js.indexOf(".api", idx)) !== -1) {
    console.log("Context near '.api':", js.substring(idx - 100, idx + 100));
    idx += 4;
  }
  
  idx = 0;
  while ((idx = js.indexOf("url", idx)) !== -1) {
    console.log("Context near 'url':", js.substring(idx - 100, idx + 100));
    idx += 3;
  }

  // Let's print the entire raw content of the file since it might be quite short!
  // Wait, if it is short, let's print the whole file!
  if (js.length < 15000) {
    console.log("\nFull JS code:");
    console.log(js);
  } else {
    console.log("\nJS too long to print in full.");
  }
}

run();
