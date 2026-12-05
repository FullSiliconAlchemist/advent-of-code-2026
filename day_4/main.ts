import { fetchInput } from "../fetchInput.ts";
import { toGrid } from "../toGrid.ts";

(async () => {
    const input = await fetchInput(4);
    // const grid = toGrid('o??v???y');
    const grid = toGrid(input.trimEnd().replace(/\n/g, ""));
    console.log(grid)
    const trace = process.argv.includes("--trace");

    let minAmount = 0;

    for (let i = 0; i < grid.length; i++) {
        const row = grid[i];
        const numFound = new Set(row.filter(color => color !== "?")).size;
        if (trace) console.log(`\nBarcode ${i + 1}: ${row.join("")}`);

        // AI Solution
        for (let k = Math.max(1, numFound); k <= row.length; k++) {
            let fits = true;
            if (trace) console.log(`  k = ${k}`);

            for (let slot = 0; slot < k && fits; slot++) {
                let color: string | undefined;
                const visits: string[] = [];

                // Walk down one column of the diagram.
                for (let j = slot; j < row.length; j += k) {
                    if (trace) visits.push(`[${j}] ${row[j]}`);
                    if (row[j] === "?") continue;

                    if (color === undefined) {
                        color = row[j];
                    } else if (row[j] !== color) {
                        fits = false;
                        break;
                    }
                }
                if (trace) {
                    const result = fits ? color ?? "any color" : `conflict with ${color}`;
                    console.log(`    slot ${slot}: ${visits.join(" → ")}  (${result})`);
                }
            }

            if (fits) {
                minAmount += k;
                if (trace) console.log(`  Fits. Add ${k}, running total ${minAmount}.`);
                break;
            }
        }

        // const verifyPattern = (hyp: string, original: string) => {
        //     for (let i = 0; i < hyp.length; i++) {
        //         if (original[i] === "?") {
        //             continue;
        //         }
        //
        //         if (hyp[i] !== original[i]) {
        //             return false;
        //         }
        //     }
        //
        //     return true;
        // };
        //
        // let amountToAdd = 0;
        //
        // const rec = (l: string[]): string[] => {
        //     if (l.length % 2 !== 0) {
        //         if (l.length > 2) {
        //             console.log(l);
        //         }
        //         return l;
        //     }
        //
        //
        //     const a = l.slice(0, l.length / 2);
        //     const b = l.slice(l.length / 2);
        //
        //     let pattern = '';
        //     for (let j = 0; j < a.length; j++) {
        //         const x = a[j];
        //         const y = b[j];
        //
        //         if (x === y && y !== '?') {
        //             break;
        //         } else if (x !== y && y !== '?' && x !== '?') {
        //             break;
        //         }
        //
        //         pattern += [x, y].filter((x) => x !== "?")[0] || possible[Math.floor(Math.random() * possible.length)];
        //     }
        //
        //     // Find pattern if none go level deeper
        //     if (pattern !== '') {
        //         const gridStr = grid[i].join('');
        //         const repeatN = grid[i].length / pattern.length;
        //         const hyp = pattern.repeat(repeatN);
        //
        //         console.log({ hyp, gridStr });
        //         if (verifyPattern(hyp, gridStr)) {
        //             console.log({ pattern });
        //             amountToAdd += pattern.length;
        //             return l;
        //         }
        //     }
        //
        //     return rec(a).concat(rec(b));
        // }
        //
        // rec(grid[i]);
        // minAmount += amountToAdd === 0 ? max : amountToAdd;
        //
        // console.log('\n');
    }

    console.log(minAmount);
})();
