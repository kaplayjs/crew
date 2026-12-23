import type { SpriteCrewItem } from "@/types/crew.js";
import huldaSpriteO from "./hulda-o.png";
import huldaSprite from "./hulda.png";

export const huldaData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Hulda",
    description: "Hau hau",
    author: "misanthrope",
    secret: "It's kaappi's pet",
    tags: ["emojis", "animals"],
    type: "Sprite",
    origin: "Commission",
    sprite: huldaSprite,
    outlined: huldaSpriteO,
    crewmeta: {
        birthday: "22/12",
        age: 7,
        favoriteColor: "black",
        favoriteFood: "bones with dried meat",
        gender: 1,
        height: 0.8,
        hobbies: ["playing with her sister", "zooming"],
        origin: "Finland",
        species: "dog",
        weight: 28,
    },
    searchTerms: ["dog"],
};
