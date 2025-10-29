import { create } from "zustand";
import type { People } from "../interfaces/People";

interface PeopleState {
  peopleList: People[];
  setPeopleList: (peopleList: any[]) => void;
}

export const usePeopleStore = create<PeopleState>((set) => ({
  peopleList: [],
  setPeopleList: (peopleList: People[]) => set({ peopleList }),
}));