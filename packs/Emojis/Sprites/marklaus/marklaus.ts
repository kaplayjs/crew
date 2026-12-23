import type { SpriteCrewItem } from "@/types/crew";
import marklausSpriteO from "./marklaus-o.png";
import marklausSprite from "./marklaus.png";

export const marklausData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Marklaus",
    description: "Santa of KAWorld.",
    author: "misanthrope",
    secret: "Do you believe in me?",
    tags: ["emojis"],
    type: "Sprite",
    origin: "Official",
    sprite: marklausSprite,
    outlined: marklausSpriteO,
    appearances: [
        {
            name: "KA-Mas Jam",
            description:
                "Marklaus brought us the most important gift, the jam theme!",
            link: "https://itch.io/jam/kamas-jam",
            type: "other",
            canon: true,
        },
    ],
    searchTerms: ["santa", "claus", "winter", "ka-mas", "x-mas", "christmas"],
};
