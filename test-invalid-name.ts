import fetch from "node-fetch";

async function run() {
  const name = "InvalidCharacterNameThatDoesNotExist12345";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  const match = html.match(/(?:var\s+)?HOM\s*=\s*(\{[\s\S]*?\});/);
  if (match) {
    console.log("Found HOM object.");
    try {
      const obj = new Function(`return ${match[1]};`)();
      console.log("Main keys:", Object.keys(obj));
      // Does it have some character properties? Or does it contain a name?
      console.log("Character:", obj.character);
      // Wait, is there an error or message in the HTML? E.g., not found, or is it empty?
      console.log("Check if player name or similar is entered inside HOM:", obj.character?.name || obj.characterName || obj.name);
      
      // Let's print out the sum of cols.details totals
      const totalsObj = obj.cols?.details;
      if (totalsObj) {
        const sum = Object.values(totalsObj).reduce((sum: number, mon: any) => sum + (mon.total || 0), 0);
        console.log("Sum of monument points:", sum);
      }
    } catch (e: any) {
      console.log("Parsing HOM failed:", e.message);
    }
  } else {
    console.log("No HOM object found inside HTML.");
  }

  // Let's print any text lines matching a class/id containing "error" or "not found" or "warning"
  const lines = html.split("\n");
  lines.forEach((line) => {
    if (line.toLowerCase().includes("error") || line.toLowerCase().includes("not found") || line.toLowerCase().includes("warning") || line.toLowerCase().includes("alert")) {
      console.log("Matching HTML line:", line.trim().substring(0, 200));
    }
  });
}

run();
