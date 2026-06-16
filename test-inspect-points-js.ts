import fetch from "node-fetch";

async function run() {
  const url = "https://2hom.staticwars.com/combo/_/js/points.1dd99894.js";
  const res = await fetch(url);
  const js = await res.text();
  console.log("=== points.1dd99894.js ===");
  console.log("Length:", js.length);
  
  if (js.length < 35000) {
    console.log("Printing in full to understand exact parser formulas:");
    console.log(js);
  } else {
    console.log("JS too long, logging keywords...");
    // print some chunks
    let index = 0;
    while ((index = js.indexOf("devotion", index)) !== -1) {
      console.log("\nContext around 'devotion':");
      console.log(js.substring(index - 100, index + 300));
      index += 8;
    }
  }
}

run();
