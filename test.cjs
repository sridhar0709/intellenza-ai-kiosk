const fs = require("node:fs");
const assert = require("node:assert/strict");
const html = fs.readFileSync(__dirname+"/index.html","utf8");
const fn = html.match(/function reply\(question\)\{[\s\S]*?answer\.textContent=text;speak\(text\)\s*\}/)[0];
const answer = {};
const reply = new Function("answer","speak",fn+";return reply")(answer,()=>{});
for(const [input,expected] of [["Hi, workshop fee?",200],["Symposium price",250],["Workshop and symposium fee",400],["Hi","Welcome"]]){
  reply(input);
  assert.ok(answer.textContent.includes(expected),answer.textContent);
}
