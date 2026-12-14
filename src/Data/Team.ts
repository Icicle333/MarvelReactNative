import type { Hero } from "./Hero";
export interface Team {
    name: string;
    members: {
        confirmed?: Hero[];
        uncofrmed?: Hero[];
    };
}