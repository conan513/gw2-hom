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
  const match = html.match(/(?:var\s+)?HOM\s*=\s*(\{[\s\S]*?\});/);
  if (match) {
    const obj = new Function(`return ${match[1]};`)();
    console.log("Found HOM object for Conan a kegyetlen!");
    console.log("Devotion:", obj.character?.devotion);
    console.log("Resilience:", obj.character?.resilience);
    console.log("Valor:", obj.character?.valor);
    console.log("Honor:", obj.character?.honor);
    console.log("Fellowship:", obj.character?.fellowship);
    
    // Check if there is high level points or any non-zero fields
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
    
    // Let's also check if there is an error block on this character
    // E.g., does the HTML contain class "hide" on id "char-error"?
    const errorIndex = html.indexOf('id="char-error"');
    if (errorIndex !== -1) {
      console.log("Error element outer HTML snippet:");
      console.log(html.substring(errorIndex - 50, errorIndex + 150));
    }
  } else {
    console.log("No HOM object found inside HTML.");
  }
}

run();
