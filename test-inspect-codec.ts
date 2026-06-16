import fetch from "node-fetch";

async function run() {
  const url = "https://2hom.staticwars.com/combo/_/js/lib/Base64Codec.2e2f6a63.js";
  const res = await fetch(url);
  const js = await res.text();
  console.log("=== Base64Codec.2e2f6a63.js ===");
  console.log(js);
}

run();
