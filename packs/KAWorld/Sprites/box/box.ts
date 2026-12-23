import type { SpriteCrewItem } from "@/types/crew";
import boxSpriteO from "./box-o.png";
import boxSprite from "./box.png";

export const boxData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Box",
    description: "Box from the Sokoban game.",
    author: "misanthrope",
    secret: "Soks are inside.",
    tags: ["objects", "tiles"],
    type: "Sprite",
    origin: "Official",
    sprite: boxSprite,
    outlined: boxSpriteO,
    appearances: [
        {
            name: "Sokoban",
            description: "Made for the Sokoban game example",
            link: "https://play.kaplayjs.com/?example=sokoban",
            type: "kaplayground",
            canon: true,
        },
    ],
    searchTerms: ["crate"],
};
