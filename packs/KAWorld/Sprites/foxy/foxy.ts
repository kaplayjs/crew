import type { SpriteCrewItem } from "@/types/crew.js";
import foxySpriteO from "./foxy-o.png";
import foxySprite from "./foxy.png";

export const foxyData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Foxy",
    sprite: foxySprite,
    outlined: foxySpriteO,
    description: "The quick orange Foxy jumps over the lazy Marroc.",
    secret: "What does the fox say?",
    author: "misanthrope",
    tags: ["crew", "animals"],
    type: "Sprite",
    origin: "Official",
    crewmeta: {
        birthday: "13/06", // Happy Font.ttf release
        age: 1.5,
        height: 0.6,
        weight: 18,
        species: "fox",
        origin: "High Tatras",
        hobbies: ["jumping", "sleeping"],
        favoriteFood: "berries",
        favoriteColor: "orange",
        gender: 1,
    },
    appearances: [
        {
            name: "Happy Font Presentation",
            description: "Introduced with Happy Font.ttf release",
            link: "https://kaplay.itch.io/happy",
            type: "other",
            canon: true,
        },
    ],
};
