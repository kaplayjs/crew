import type { SpriteCrewItem } from "@/types/crew";
import morkSpriteO from "./mork-o.png";
import morkSprite from "./mork.png";

export const morkData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Mork",
    description: "Oh h.. ohno. *mork*",
    author: "misanthrope",
    secret: "Shrimp allergy allegedly",
    tags: ["emojis"],
    type: "Sprite",
    origin: "Official",
    sprite: morkSprite,
    outlined: morkSpriteO,
    searchTerms: ["mark"],
};
