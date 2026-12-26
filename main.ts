import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const { MAKEFUN_INPUT_DIR: input, MAKEFUN_OUTPUT_DIR: output } = process.env;
const file = readdirSync(input)[0];
const text = readFileSync(input + "/" + file, "utf8");
const answer = text.replace(/[^\n]+/g, (line) => [...line].reverse().join(""));
writeFileSync(output + "/" + file.replace(".in", ".out"), text && !text.endsWith("\n") ? answer + "\n" : answer);
