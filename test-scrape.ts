import fetch from "node-fetch";

async function scrape() {
  const name = "Maledict The Great";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
      }
    });
    const html = await res.text();
    
    console.log("HTML length:", html.length);
    
    // Look for lines containing "points" or numbers or "monument"
    const lines = html.split("\n");
    console.log("\n--- Lines with points or score or total or class/id ---");
    lines.forEach((line, index) => {
      if (line.includes("points") || line.includes("Score") || line.includes("total") || line.includes("Monument") || line.includes("monument") || line.includes("value") || line.includes("class=\"") || line.includes("id=\"") || line.includes("var ") || line.includes("const ")) {
        if (line.length < 200) {
          console.log(`Line ${index}: ${line.trim()}`);
        } else {
          console.log(`Line ${index} (truncated): ${line.trim().substring(0, 200)}...`);
        }
      }
    });
  } catch (err: any) {
    console.error("Scraping failed:", err);
  }
}

scrape();
