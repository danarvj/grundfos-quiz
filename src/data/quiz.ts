export type PersonaId =
  | "saving-specialist"
  | "steadfast-superhero"
  | "comfort-captain"
  | "planet-preserver";

export type Situation = "renting" | "planning" | "owning";

export const personas: Record<
  PersonaId,
  { name: string; article: string; tagline: string; intro: string; keywords: string[] }
> = {
  "saving-specialist": {
    name: "Saving Specialist",
    article: "a",
    tagline: "You like knowing that your money is spent well!",
    intro:
      "You like making smart decisions with your money. You look beyond the initial price and consider long-term costs, energy consumption and potential savings. For you, a good investment is one that pays off over time.",
    keywords: ["Lowering bills", "Long-term savings", "Understand costs", "Value for money"],
  },
  "steadfast-superhero": {
    name: "Steadfast Superhero",
    article: "a",
    tagline: "You like knowing that everything just works.",
    intro:
      "You value reliability and are always prepared for unexpected issues. You act quickly to fix small problems before they become bigger ones.",
    keywords: ["Reliability", "Prevention", "Built to last", "Peace of mind"],
  },
  "comfort-captain": {
    name: "Comfort Captain",
    article: "a",
    tagline: "You like a home that feels good every single day.",
    intro:
      "You appreciate the little things that make a home feel warm and welcoming. You look for ways to use less water and energy and to make things last.",
    keywords: ["Warmth", "Water pressure", "Everyday ease", "Little luxuries"],
  },
  "planet-preserver": {
    name: "Planet Preserver",
    article: "a",
    tagline: "Sustainability & responsibility!",
    intro:
      "You care about the impact your everyday choices have on the planet. Saving water and energy matters to you, and you're willing to make thoughtful changes to create a more sustainable home and future. .",
    keywords: ["Reducing energy consumption", "Everyday sustainable habits", "Making responsible choices"],
  },
};

export const situations: { id: Situation; title: string; line: string; description: string; cta: string }[] = [
  {
    id: "renting",
    title: "I’m renting",
    line: "Small changes. Better everyday living.",
    description: "Explore simple checks and helpful questions to ask your landlord.",
    cta: "Advice you can act on",
  },
  {
    id: "planning",
    title: "I’m planning to buy",
    line: "Start with the right questions.",
    description: "Know what to look for at a viewing and what to ask about heating and water.",
    cta: "Your viewing checklist",
  },
  {
    id: "owning",
    title: "I already own a home",
    line: "Make your home work for you.",
    description: "Understand your systems and explore improvements with an installer.",
    cta: "Your home, explained",
  },
];

type Option = { text: string; persona: PersonaId };
export type Question = { id: string; prompt: string; options: Option[] };

const SS = "saving-specialist", SH = "steadfast-superhero", CC = "comfort-captain", PP = "planet-preserver";

export const questions: Question[] = [
  {
    id: "afternoon",
    prompt: "When I use the washing machine...",
    options: [
      { text: "I appreciate quick programs that allows me to do my laundry faster and easier", persona: CC },
      { text: "I choose the ECO program whenever possible, to reduce water and energy consumption.", persona: PP },
      { text: "I wait until I have a full load, to keep my laundry costs down.", persona: SS },
      { text: "I regularly clean the filter and check the drum, to prevent unexpected issues.", persona: SH },
    ],
  },
  {
    id: "water",
    prompt: "Imagine you could receive one of these gifts for your home. Which would you choose?",
    options: [
      { text: "A set of soft, comfortable cushions for my sofa.", persona: CC },
      { text: "A smart device that helps me track my household expenses. ", persona: SS },
      { text: "A set of solar-powered lights for my home.", persona: PP },
      { text: "A complete professional toolkit for home repairs.", persona: SH },
    ],
  },
  {
    id: "vacuum",
    prompt: "You’ve just bought a new vacuum cleaner. What would you be most excited to tell your friends?",
    options: [
      { text: "“I got all the features I wanted for half the price of the popular model.”", persona: SS },
      { text: "“Every part can be repaired or replaced instead of throwing the whole thing away.”", persona: PP },
      { text: "“Cleaning takes half the time now!”", persona: CC },
      { text: "“It comes with a ten-year warranty!”", persona: SH },
    ],
  },
  {
    id: "shower",
    prompt: "Imagine you could design your perfect shower. What would be your top priority?",
    options: [
      { text: "Making every shower feel like a spa experience.", persona: CC },
      { text: "Having reliable water pressure and temperature at all times.", persona: SH },
      { text: "Using as little water and energy as possible.", persona: PP },
      { text: "Keeping the running costs as low as possible.", persona: SS },
    ],
  },
  {
    id: "autumn",
    prompt: "The first cold day of autumn arrives. Which of these sounds most like you?",
    options: [
      { text: "Time to bring out my favourite woollen sweater and thick socks. The heating can wait.", persona: PP },
      { text: "Time to adjust the heating schedule before the winter bills arrive.", persona: SS },
      { text: "I’ve already checked that the heating is ready for winter.", persona: SH },
      { text: "Finally, an excuse to turn up the heating and enjoy a cosy evening at home!", persona: CC },
    ],
  },
  {
    id: "away",
    prompt: "You’re going away for two weeks. What would you do before leaving?",
    options: [
      { text: "Arrange for someone to check on the house.", persona: SH },
      { text: "Make sure the house will be warm when I return.", persona: CC },
      { text: "Adjust the household settings to avoid paying for things I’m not using.", persona: SS },
      { text: "Make sure no food goes to waste while I'm away.", persona: PP },
    ],
  },
  {
    id: "dream-home",
    prompt: "Which of these homes would you find most attractive?",
    options: [
      { text: "A home that leaves me with more money to spend on the things I enjoy.", persona: SS },
      { text: "A home that makes sustainable living a natural part of everyday life.", persona: PP },
      { text: "A home where even ordinary daily routines feel a little luxurious.", persona: CC },
      { text: "A home where the equipment is built to last and unexpected repairs are rare.", persona: SH },
    ],
  },
];
