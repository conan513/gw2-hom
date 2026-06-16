import fetch from "node-fetch";

async function parseHOM() {
  const name = "Maledict The Great";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
      }
    });
    const html = await res.text();
    
    // Find "var HOM = " or "HOM = "
    const match = html.match(/(?:var\s+)?HOM\s*=\s*(\{[\s\S]*?\});/);
    if (match) {
      const homString = match[1];
      try {
        const obj = new Function(`return ${homString};`)();
        console.log("Root keys:", Object.keys(obj));
        console.log("Character fields:", Object.keys(obj.character || {}));
        
        // Let's print of specific monuent points or totals! Wait, is there a total?
        // Let's print devotion, fellowship, resilience, valor, honor under character
        console.log("Devotion monument in character:", obj.character?.devotion);
        console.log("Resilience monument in character:", obj.character?.resilience);
        console.log("Valor monument in character:", obj.character?.valor);
        console.log("Honor monument in character:", obj.character?.honor);
        console.log("Fellowship monument in character:", obj.character?.fellowship);
        
        // Let's print the general points if we can find where ArenaNet keeps points.
        // Wait, did we see:
        // Line 522: "total": 8
        // Line 527: "total": 8
        // Line 532: "total": 18
        // Line 537: "total": 8
        // Line 542: "total": 8
        // Let's check where those are!
        const pointsMatch = html.match(/"total"\s*:\s*(\d+)/g);
        console.log("Match of total points in html:", pointsMatch);
        
        // Or maybe they are under some rules or categories
        console.log("Rules total or other values:", obj.rules);
        
      } catch (err: any) {
        console.error("Evaluation failed:", err.message);
      }
    } else {
      console.log("Did not find HOM block in HTML.");
    }
  } catch (err: any) {
    console.error("Scraping failed:", err);
  }
}

parseHOM();
