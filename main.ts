import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const [entryName] = readdirSync("/input");
writeFileSync(`/output/${entryName.slice(0,-3)}.out`,readFileSync(`/input/${entryName}`,"latin1").replace(/[A-Za-z]/g,glyph=>String.fromCharCode(glyph.charCodeAt(0)^32)),"latin1");
