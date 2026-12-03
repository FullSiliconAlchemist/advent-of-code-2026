import { fetchInput } from "../fetchInput.ts";

(async () => {
    const input = await fetchInput(3);
    console.log(input);
})();
