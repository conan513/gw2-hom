import fetch from "node-fetch";

async function run() {
  const url = "https://2hom.staticwars.com/combo/_/js/_config.d87bfc0d.js&/js/bootstrap.ba1bf3fe.js";
  const res = await fetch(url);
  const js = await res.text();
  console.log("=== bootstrap.ba1bf3fe.js ===");
  console.log(js);
}

run();
