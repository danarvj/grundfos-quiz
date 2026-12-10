import type { PersonaId, Situation } from "./quiz";

export type Topic = { title: string; text: string; cta: string; href?: string };

const todo: Topic[] = [{ title: "TODO", text: "Content for this persona and situation.", cta: "Explore" }];

export const content: Record<PersonaId, Record<Situation, Topic[]>> = {
  "saving-specialist": {
    renting: [
      { title: "Understand your bills", text: "Learn what affects your home’s energy consumption and how your heating system contributes to your monthly costs.", cta: "Explore energy costs" },
      { title: "Where does your water go?", text: "Discover how much water everyday activities use and how small changes can reduce consumption.", cta: "Explore water consumption" },
      { title: "Know what you’re responsible for", text: "Understand what is included in your rent, what you pay separately and when to contact your landlord about a problem.", cta: "Explore renter responsibilities" },
    ],
    planning: [
      { title: "Look beyond the asking price", text: "Discover the hidden costs of owning a home, from heating and water bills to maintenance and running expenses.", cta: "Explore home ownership costs" },
      { title: "Understand the home’s systems", text: "Learn how heating, hot water and water pressure systems work, and what to look out for when viewing a property.", cta: "Explore home systems" },
      { title: "Invest in long-term savings", text: "Understand how energy-efficient systems can affect your future bills and why the cheapest option isn’t always the cheapest in the long run.", cta: "Explore long-term savings" },
    ],
    owning: [
      { title: "Understand your energy costs", text: "Discover what’s driving your energy bills and how your heating system contributes to your household expenses.", cta: "Explore energy costs" },
      { title: "Save water and money", text: "Discover how much water your household uses, what contributes to unnecessary consumption and where you could save.", cta: "Explore water savings" },
      { title: "When is an upgrade worth it?", text: "Compare initial investments with long-term running costs and discover when upgrading your home’s systems could pay off.", cta: "Explore long-term value" },
    ],
  },
  "steadfast-superhero": { renting: todo, planning: todo, owning: todo },
  "comfort-captain": { renting: todo, planning: todo, owning: todo },
  "planet-preserver": { renting: todo, planning: todo, owning: todo },
};
