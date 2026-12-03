import { mkdirSync, writeFileSync } from "node:fs";

const entry = [
  "SMOKY MISO-HONEY FRIED RICE (serves 2)",
  "Upgrade: miso-honey glaze caramelises on hot rice.",
  "SAUCE: 2 tbsp soy, 1 tbsp kecap manis, 1 tbsp miso, 1 tsp honey, 1 tsp sesame oil, 1 tsp rice vinegar, 1/2 tsp chilli flakes.",
  "NEED: 3 cups cold day-old rice, 150g diced chicken thigh, 2 eggs beaten, 1 cup peas and carrots, 3 spring onions sliced, 3 garlic cloves minced, 1 tbsp grated ginger, 1 tbsp oil.",
  "COOK: 1 High heat 1 min, add oil. 2 Fry chicken 3 min till golden, remove. 3 Medium-high, scramble eggs 1 min, remove. 4 Fry garlic and ginger 30 sec. 5 Add veg 2 min. 6 High, add rice, press flat 2 min, toss 2 min. 7 Pour sauce round wok edge, toss 2 min. 8 Return chicken, egg, spring onions, toss 1 min.",
  "VARIATIONS: 1 Use 150g prawns or tofu instead of chicken. 2 Add 1/2 cup charred sweetcorn and lime zest.",
  "TIPS: 1 Use cold day-old rice, never fresh. 2 Keep wok very hot and stir less, so grains char, not steam. 3 Sauce on the wok edge, not on rice, keeps grains separate, smoky, never soggy.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
