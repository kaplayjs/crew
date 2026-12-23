import type { SpriteCrewItem } from "@/types/crew";
import breanSpriteO from "./brean-o.png";
import breanSprite from "./brean.png";

export const breanData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Brean",
    description: "A frozen bean. Stored in the fridge for later.",
    author: "misanthrope",
    secret: "Brrr it's so cold..",
    tags: ["emojis"],
    type: "Sprite",
    origin: "Official",
    sprite: breanSprite,
    outlined: breanSpriteO,
    searchTerms: ["bean", "winter", "ka-mas", "x-mas", "christmas"],
};
