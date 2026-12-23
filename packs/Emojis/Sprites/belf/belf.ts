import type { SpriteCrewItem } from "@/types/crew";
import belfSpriteO from "./belf-o.png";
import belfSprite from "./belf.png";

export const belfData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Belf",
    description: "The number one helper of Marklaus.",
    author: "misanthrope",
    secret: "I stole a toy. I mean borrowed.",
    tags: ["emojis"],
    type: "Sprite",
    origin: "Official",
    sprite: belfSprite,
    outlined: belfSpriteO,
    searchTerms: ["bean", "santa", "winter", "ka-mas", "x-mas", "christmas"],
};
