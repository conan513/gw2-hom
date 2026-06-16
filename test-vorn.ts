import fetch from "node-fetch";

async function run() {
  const name = "Vorn Frostbrand";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  console.log("HTML length:", html.length);
  console.log("Does 'Vorn' exist in HTML (case insensitive)?", html.toLowerCase().includes("vorn"));
  console.log("Does 'Frostbrand' exist in HTML (case insensitive)?", html.toLowerCase().includes("frostbrand"));
}

run();
