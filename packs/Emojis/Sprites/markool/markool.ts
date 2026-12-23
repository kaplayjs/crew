import type { SpriteCrewItem } from "@/types/crew";
import markoolSpriteO from "./markool-o.png";
import markoolSprite from "./markool.png";

export const markoolData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Markool",
    description: "Mark is the coolest cheese ever.",
    author: "misanthrope",
    secret: "Can't see through them.",
    tags: ["emojis"],
    type: "Sprite",
    origin: "Official",
    sprite: markoolSprite,
    outlined: markoolSpriteO,
    searchTerms: ["sunglasses"],
};
