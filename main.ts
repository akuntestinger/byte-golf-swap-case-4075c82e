import fs from "fs";
const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
fs.writeFileSync("/output/" + file.slice(0, -3) + ".out", text.replace(/[a-zA-Z]/g, c => String.fromCharCode(c.charCodeAt(0) ^ 32)));
