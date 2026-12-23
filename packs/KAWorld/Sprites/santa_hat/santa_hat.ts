import type { SpriteCrewItem } from "@/types/crew";
import santaHatSpriteO from "./santa_hat-o.png";
import santaHatSprite from "./santa_hat.png";

export const santa_hatData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Santa Hat",
    description: "Worn by Marklaus.",
    author: "misanthrope",
    secret: "Did Marklaus lose it again?!",
    tags: ["objects"],
    type: "Sprite",
    origin: "Official",
    sprite: santaHatSprite,
    outlined: santaHatSpriteO,
    searchTerms: ["claus", "klaus", "winter", "ka-mas", "x-mas", "christmas"],
};
