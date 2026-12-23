import type { SpriteCrewItem } from "@/types/crew";
import giftSpriteO from "./gift-o.png";
import giftSprite from "./gift.png";

export const giftData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Gift",
    description: "A mysterious Christmas present neatly wrapped.",
    author: "misanthrope",
    secret: "No one knows what's inside!",
    tags: ["objects"],
    type: "Sprite",
    origin: "Official",
    sprite: giftSprite,
    outlined: giftSpriteO,
    searchTerms: [
        "present",
        "santa",
        "claus",
        "klaus",
        "winter",
        "ka-mas",
        "x-mas",
        "christmas",
    ],
};
