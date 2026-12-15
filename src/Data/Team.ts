import type { Hero } from "./Hero";
export interface Team {
    name: string;
    members: Member;
}

export interface Member {
    confirmed? : Hero[];
    unconfirmed?: Hero[];
}