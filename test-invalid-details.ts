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
  
  // Find HOM object
  const match = html.match(/(?:var\s+)?HOM\s*=\s*(\{[\s\S]*?\});/);
  if (match) {
    const obj = new Function(`return ${match[1]};`)();
    console.log("Cols details for non-existent char:", obj.cols?.details);
    // Let's also check if "HOM.characterName" or similar exists, or "HOM.character.name" etc.
    console.log("Character Name in HOM:", obj.characterName || obj.name || obj.character?.name);
    // Is there any field inside obj that indicates failure or success?
    console.log("Check if some other fields indicate empty state:");
    console.log("obj.character keys:", Object.keys(obj.character || {}));
    
    // Let's print out the first 5 places where "class=" occurs with "error" or "hide" or "show"
    let idx = 0;
    while ((idx = html.indexOf('id="char-error"', idx)) !== -1) {
      console.log("\nFound char-error block:");
      console.log(html.substring(idx - 100, idx + 400));
      idx += 20;
    }
    
    // Is there some specific flag? Let's check "Maledict The Great"'s HOM values vs "Invalid..."'s HOM values to see differences!
  }
}

run();
