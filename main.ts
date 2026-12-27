import fs from "fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", text.replace(/[a-zA-Z]/g, c => String.fromCharCode(c.charCodeAt(0) ^ 32)));
