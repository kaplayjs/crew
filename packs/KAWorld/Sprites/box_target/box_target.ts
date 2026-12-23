import type { SpriteCrewItem } from "@/types/crew";
import boxTargetSpriteO from "./box_target-o.png";
import boxTargetSprite from "./box_target.png";

export const box_targetData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Box Target",
    description: "Target from the Sokoban game, move a box there.",
    author: "misanthrope",
    secret: "Did you miss me?",
    tags: ["objects", "tiles"],
    type: "Sprite",
    origin: "Official",
    sprite: boxTargetSprite,
    outlined: boxTargetSpriteO,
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
