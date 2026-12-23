import type { SpriteCrewItem } from "@/types/crew.js";
import huldingSpriteO from "./hulding-o.gif";
import huldingSpritesheetO from "./hulding-o.png";
import huldingSprite from "./hulding.gif";
import huldingSpritesheet from "./hulding.png";

export const huldingData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Hulding",
    description: "Hulda but smiling.",
    author: "misanthrope",
    secret: "It's kaappi's pet",
    tags: ["emojis", "animals"],
    type: "Sprite",
    origin: "Commission",
    sprite: huldingSprite,
    outlined: huldingSpriteO,
    searchTerms: ["dog", "hulda"],
    spritesheet: {
        sprite: huldingSpritesheet,
        outlined: huldingSpritesheetO,
    },
    loadSpriteOpt: {
        sliceX: 2,
        anims: {
            "anim": {
                from: 0,
                to: 1,
                loop: true,
                speed: 3.33,
            },
        },
    },
};
