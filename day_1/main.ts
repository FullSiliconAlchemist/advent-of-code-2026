import {fetchInput} from "../fetchInput.ts";

(async () => {
    const i = await fetchInput(1);
    // console.log(typeof i); string
    const arr = i.split('\n').map((line) => line.trim());
    const m = new Map<string, number>();

    for (const num of arr) {
        if (Number(num)) {
            m.set(num, m.get(num) ? m.get(num)! + 1 : 1)
        }
    }

    const sorted = [...m.entries()]
        .sort((a, b) => a[1] - b[1]);

    const cursor = sorted.length - 1;
    const [a] = sorted[cursor];
    const [b] = sorted[cursor - 1];
    const [c] = sorted[cursor - 2];

    console.log([a, b, c])

    // Part 1
    const answer = Number(a) * Number(b) * Number(c);

    console.log(answer);

    console.log(sorted)
    // Part 2
    const answer1 = Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0]);
    console.log(answer1);
})();