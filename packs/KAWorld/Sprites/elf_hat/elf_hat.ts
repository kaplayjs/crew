import type { SpriteCrewItem } from "@/types/crew";
import elfHatSpriteO from "./elf_hat-o.png";
import elfHatSprite from "./elf_hat.png";

export const elf_hatData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Elf Hat",
    description: "Worn by Belf.",
    author: "misanthrope",
    secret: "Bean stole Marklaus hat and recolored.",
    tags: ["objects"],
    type: "Sprite",
    origin: "Official",
    sprite: elfHatSprite,
    outlined: elfHatSpriteO,
    searchTerms: [
        "santa",
        "claus",
        "klaus",
        "winter",
        "ka-mas",
        "x-mas",
        "christmas",
    ],
};
