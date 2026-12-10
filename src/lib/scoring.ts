import type { PersonaId } from "../data/quiz";

const IDS: PersonaId[] = ["saving-specialist", "steadfast-superhero", "comfort-captain", "planet-preserver"];

/**
 * One point per answer. Highest total wins.
 * Tie-break: among the tied personas, the one the person picked most recently
 * (later questions are the more reflective "what kind of home do I want" ones).
 */
export function pickPersona(answers: PersonaId[]) {
  const scores = Object.fromEntries(IDS.map((id) => [id, 0])) as Record<PersonaId, number>;
  answers.forEach((a) => scores[a]++);
  const top = Math.max(...Object.values(scores));
  const tied = IDS.filter((id) => scores[id] === top);
  let winner = tied[0];
  if (tied.length > 1) {
    for (let i = answers.length - 1; i >= 0; i--) {
      if (tied.includes(answers[i])) { winner = answers[i]; break; }
    }
  }
  const runnerUp = IDS.filter((id) => id !== winner).sort((a, b) => scores[b] - scores[a])[0];
  return { winner, scores, tied: tied.length > 1, runnerUp };
}
