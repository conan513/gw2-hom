import fetch from "node-fetch";

async function run() {
  const name = "Vlaicu";
  const url = `https://hom.guildwars2.com/query?name=${encodeURIComponent(name)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36"
    }
  });
  const html = await res.text();
  const match = html.match(/(?:var\s+)?HOM\s*=\s*(\{[\s\S]*?\});/);
  if (match) {
    const obj = new Function(`return ${match[1]};`)();
    console.log(`Found HOM object for ${name}!`);
    
    // Check non-zero fields
    let nonZeroFields: string[] = [];
    for (const key of Object.keys(obj.character || {})) {
      const subObj = obj.character[key];
      for (const subKey of Object.keys(subObj || {})) {
        if (subObj[subKey] !== 0) {
          nonZeroFields.push(`${key}.${subKey} = ${subObj[subKey]}`);
        }
      }
    }
    console.log("Non-zero fields in character:", nonZeroFields);
    
    // Check if error box is visible
    const errorIndex = html.indexOf('id="char-error"');
    if (errorIndex !== -1) {
      console.log("Error block class attribute:");
      console.log(html.substring(errorIndex, errorIndex + 100));
    }
  } else {
    console.log("No HOM object found inside HTML.");
  }
}

run();
