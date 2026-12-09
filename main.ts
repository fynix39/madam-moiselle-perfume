// Madam Moiselle perfume recipe — make.fun entry.
// Emits one compact DIY recipe to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";

const recipe =
  "Inspired-by 30ml: 6ml oils (top1/heart2/base3ml) in 24ml perfumer alcohol—orange/mandarin/bergamot/orange blossom 3:2:2:1; Turkish rose/jasmine/ylang-ylang/mimosa 4:2:1:1; patchouli/white musk/vanilla/vetiver/tonka/opoponax 2:3:2:1:1:1. Macerate dark 4wk; patch-test, flammable.";

const characters = [...recipe].length;
if (characters < 1 || characters > 280 || recipe.trim().length === 0) {
  throw new Error("recipe is outside the 1-280 character gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", recipe, "utf8");
