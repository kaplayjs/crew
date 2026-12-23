import type { SpriteCrewItem } from "@/types/crew";
import boxSturdySpriteO from "./box_sturdy-o.png";
import boxSturdySprite from "./box_sturdy.png";

export const box_sturdyData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Box Sturdy",
    description: "Box from the Sokoban game, but secured on target.",
    author: "misanthrope",
    secret: "I'm stronger than a regular box",
    tags: ["objects", "tiles"],
    type: "Sprite",
    origin: "Official",
    sprite: boxSturdySprite,
    outlined: boxSturdySpriteO,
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
