import type { SpriteCrewItem } from "@/types/crew";
import stopSpriteO from "./stop-o.png";
import stopSprite from "./stop.png";

export const stopData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Stop",
    description: "A stop icon.",
    author: "misanthrope",
    secret: "That's enough.",
    tags: ["ui", "icons"],
    type: "UI",
    origin: "Official",
    sprite: stopSprite,
    outlined: stopSpriteO,
};
