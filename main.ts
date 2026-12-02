// The Seriously Upgraded Fried Rice Recipe
// Writes one complete fried rice recipe to /output/entry.txt.
// The recipe is text only: nothing is cooked and nothing is bought.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SMOKY BROWN-BUTTER FRIED RICE

SAUCE: 1 tbsp kecap manis + light soy; 1 tsp dark soy, fish sauce, sesame oil; 1/2 tsp sugar.
RICE: 3 cups day-old. CHICKEN: 150 g diced thigh, 1 tsp soy + 1 tsp cornflour. VEG: 80 g peas, carrot, 2 spring onions. EGG: 2, beaten. AROMATICS: 4 garlic, 1 shallot, 1 chilli, sliced; 1 tsp ginger.

1. Wok, max heat, 2 min till smoking. 1 tbsp oil, 30 g butter; foam brown, 30 sec.
2. Chicken 2 min till golden; aside. Egg 30 sec to ribbons; lift out.
3. Aromatics 30 sec. Peas + carrot 1 min.
4. Rice in; press flat, rest 1 min to char.
5. Sauce round the hot wok edge, not on the rice, so it bubbles into smoky caramel. Toss hard 90 sec.
6. Egg + onions back, 30 sec. Finish: lime zest, chilli crisp.

VARIATIONS: Prawn - 150 g prawns, chilli crisp. Garden - mushrooms, smoked tofu, soy for fish sauce.
TIPS: Separate - day-old rice, cold; warm clumps. Smoky - wok screaming hot, never crowd. Never soggy - sauce on the hot edge, never on top; serve at once, no lid.
`;

function main(): void {
  const text = RECIPE.trimEnd() + "\n";
  if (text.length < 1 || text.length > 1000 || text.trim().length === 0) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  for (const dir of ["/output", "./output"]) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(`${dir}/entry.txt`, text, "utf8");
      console.log(`wrote ${dir}/entry.txt (${text.length} characters)`);
      return;
    } catch {
      // fall through to the next directory
    }
  }
  throw new Error("could not write entry.txt to /output or ./output");
}

main();
