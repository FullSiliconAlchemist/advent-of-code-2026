export function toGrid(input: string): string[][] {
  return input.split('\n').map((s) => [...s]);
}
