import type { Hero } from "./Hero";
import type { Team } from "./Team";

export type RootStackParamList = {
    Teams: undefined;
    Heroes : {team : Team};
    Info : {hero: Hero};
}