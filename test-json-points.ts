import fetch from "node-fetch";

async function run() {
  const name = "Conan a kegyetlen";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  
  const idx = html.indexOf('"json_points"');
  if (idx !== -1) {
    console.log("Found json_points!");
    console.log(html.substring(idx - 100, idx + 1000));
  } else {
    console.log("json_points not found directly with quotes.");
    // Search case insensitive or substring
    const idx2 = html.toLowerCase().indexOf("json_points");
    if (idx2 !== -1) {
      console.log("Found json_points (case-insensitive/approx):");
      console.log(html.substring(idx2 - 100, idx2 + 1000));
    }
  }
}

run();
