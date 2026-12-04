import { fetchInput } from "../fetchInput.ts";

const tree = '#';

const drawSquare = (length: number) => {
    const arr = [];

    const top = '#'.concat('.'.repeat(length - 2)).concat('#');
    arr.push([...top]);

    const mid = '.'.repeat(length);
    for (let i = 1; i < length - 1; i++) {
        arr.push([...mid]);
    }

    const bottom = '#'.concat('.'.repeat(length - 2)).concat('#');
    arr.push([...bottom]);

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr.length; j++) {
            process.stdout.write(arr[i][j]);
        }
        process.stdout.write('\n');
    }

    process.stdout.write('\n');
}
const solvePart1 = (grid: string[]): number => {
    let squareCount = 0;

    for (let i = 0; i < grid.length; i++) {
        // Found upper row tree
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j] === tree) {
                // Part 1
                for (let k = j + 1; k < grid[i].length; k++) {
                    if (grid[i][k] === tree) {
                        // distance between j and k
                        const length = k - j;
                        let maybeTree1;
                        let maybeTree2;

                        try {
                            // Bottom left
                            maybeTree1 = grid[i + length][j];
                            // Bottom right
                            maybeTree2 = grid[i + length][j + length];
                        } catch (err) {
                            continue;
                        }

                        if (maybeTree1 === tree && maybeTree2 === tree) {
                            squareCount += 1;
                        }
                    }
                }
            }
        }
    }

    return squareCount;
}
const solvePart2 = (grid: string[]): number => {
    let num = 0;
    for (let i = 0; i < grid.length; i++) {
        for (let j = 0; j < grid[i].length; j++) {
            if (grid[i][j] === tree) {
                try {
                    for (let k = i + 1; k < grid[i].length; k++) {
                        for (let l = j + 1; l < grid[i].length; l++) {
                            if (grid[k][l] === tree) {
                                const dr = k - i;
                                const dc = l - j;

                                const c = grid[i + dc]?.[j - dr];
                                const d = grid[k + dc]?.[l - dr];

                                if (c === tree && d === tree) {
                                    num++;
                                }
                            }
                        }
                    }
                } catch (err) {}
            }
        }
    }
    return num;
}
(async () => {
    const input = await fetchInput(3);

    // 141 x 141 input grid
    const grid = input.split("\n");

    console.log(solvePart1(grid) + solvePart2(grid));
})();
