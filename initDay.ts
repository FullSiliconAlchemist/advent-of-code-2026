import { mkdir, writeFile } from "node:fs/promises";

const [day, ...extra] = process.argv.slice(2);
if (!/^[1-9]\d*$/.test(day ?? "") || !Number.isSafeInteger(Number(day)) || extra.length) {
    console.error("Usage: npm run init -- <positive day number>");
    process.exit(1);
}

const directory = `day_${day}`;
const file = `${directory}/main.ts`;
const starter = `import { fetchInput } from "../fetchInput.ts";

(async () => {
    const input = await fetchInput(${day});
    console.log(input);
})();
`;

await mkdir(directory, { recursive: true });
try {
    await writeFile(file, starter, { flag: "wx" });
    console.log(`Created ${file}`);
} catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    console.error(`${file} already exists.`);
    process.exitCode = 1;
}
