import {fetchInput} from "../fetchInput.ts";

(async () => {
    const i = await fetchInput(2);
    const trail = 'roygbv'.split('');
    const program = i.split('');

    // Part 1
    const traverse = (t: string[], p: string[]) => {
        let totalCount = 0;
        let cursor = 0;

        for (const next of p) {
            if (!t.includes(next)) {
                continue;
            }

            let count = 0;
            do {
                count++;
                cursor++;

                if (t[cursor % 6] === next) {
                    break;
                }
            } while (true);

            totalCount += count;
        }

        return totalCount;
    }

    console.log(traverse(trail, program));

    // Part 2
    // Following the pattern mentioned rs first since they're farthest from the start then we go backwards
    const m = new Map([
        ['r', 0],
        ['v', 0],
        ['b', 0],
        ['g', 0],
        ['y', 0],
        ['o', 0],
    ])

    for (const p of program) {
        if (p.match(`r\|o\|y\|g\|b\|v`)) {
            m.set(p, m.get(p)! + 1)
        }
    }

    let newProgram = '';
    for (const [key, value] of [...m]) {
        newProgram += key.repeat(value);
    }

    console.log(newProgram);
    const result2 = traverse(trail, newProgram.split(''));
    console.log(result2);
})();