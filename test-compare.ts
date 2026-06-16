import fetch from "node-fetch";

async function run() {
  const nameValid = "Maledict The Great";
  const nameInvalid = "InvalidCharacterNameThatDoesNotExist12345";
  
  async function getHOM(name: string) {
    const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
    const res = await fetch(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
      }
    });
    const html = await res.text();
    const match = html.match(/(?:var\s+)?HOM\s*=\s*(\{[\s\S]*?\});/);
    if (match) {
      return new Function(`return ${match[1]};`)();
    }
    return null;
  }

  const homValid = await getHOM(nameValid);
  const homInvalid = await getHOM(nameInvalid);

  if (!homValid || !homInvalid) {
    console.log("Failed to load HOM objects");
    return;
  }

  console.log("--- Character properties compare ---");
  console.log("Valid Devotion:", JSON.stringify(homValid.character?.devotion));
  console.log("Invalid Devotion:", JSON.stringify(homInvalid.character?.devotion));
  console.log("\nValid Honor:", JSON.stringify(homValid.character?.honor));
  console.log("Invalid Honor:", JSON.stringify(homInvalid.character?.honor));

  // Let's log any key differences in rules or columns
  // Wait, let's look for how the UI displayed the points. Is there a javascript array or calculation?
  // Let's write a test that prints keys of homValid.rules or other fields to see where "total" might be
}

run();
