export async function fetchInput(day: number): Promise<string> {
  if (!Number.isSafeInteger(day) || day < 1) {
    throw new RangeError("Pass a positive integer for the day.");
  }

  const session = process.env.AOC_SESSION?.trim();
  if (!session) {
    throw new Error("Set AOC_SESSION to your Advent of Code session cookie value.");
  }

  const response = await fetch(`https://adventofcode.com/2026/day/${day}/input`, {
    headers: { Cookie: `session=${session}` },
    redirect: "error",
  });
  if (!response.ok) {
    throw new Error(`Could not fetch input for day ${day} (HTTP ${response.status}).`);
  }

  return response.text();
}
