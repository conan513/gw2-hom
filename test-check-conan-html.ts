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
  console.log("HTML length:", html.length);
  console.log("Does 'Conan' exist in HTML (case insensitive)?", html.toLowerCase().includes("conan"));
  console.log("Does 'kegyetlen' exist in HTML (case insensitive)?", html.toLowerCase().includes("kegyetlen"));
  
  if (html.toLowerCase().includes("conan")) {
    // Print lines containing "Conan"
    const lines = html.split("\n");
    lines.forEach((line, i) => {
      if (line.toLowerCase().includes("conan")) {
        console.log(`Line ${i}: ${line.trim().substring(0, 200)}`);
      }
    });
  }
}

run();
