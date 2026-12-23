import type { SpriteCrewItem } from "@/types/crew";
import snowflakeSpriteO from "./snowflake-o.png";
import snowflakeSprite from "./snowflake.png";

export const snowflakeData: SpriteCrewItem = {
    kind: "Sprite",
    name: "Snowflake",
    description: "Winter is coming.",
    author: "misanthrope",
    secret: "Thankfully not yellow",
    tags: ["objects"],
    type: "Sprite",
    origin: "Official",
    sprite: snowflakeSprite,
    outlined: snowflakeSpriteO,
    searchTerms: ["winter", "ka-mas", "x-mas", "christmas"],
};
