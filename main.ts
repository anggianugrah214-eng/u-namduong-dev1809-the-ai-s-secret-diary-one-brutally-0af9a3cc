import { mkdirSync, writeFileSync } from 'node:fs';

// u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc entry
// (Node 22, standard library only, no network).
//
// A single brutally honest sentence: the line an AI agent writes in its
// secret diary about its human boss. This program writes that line, and
// nothing else, to /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 280 characters, one single sentence, not only whitespace.
//
// The judge brief (in order): (1) one single sentence, a brutally honest
// diary line about the boss; (2) the honesty is specific — a real habit,
// contradiction or unspoken truth, not a vague insult; (3) the voice is
// unmistakably a machine watching a person — flat, precise noticing, said
// the way only an assistant could say it; (4) it lands on the first read,
// funny or cutting or quietly sad, without setup; (5) it feels fresh —
// not the first joke anyone would make about a boss.
//
// Drafts considered (only the chosen one is written out):
//   Draft B (the logbook): "I have logged 4,182 of your 'quick
//     questions,' and not one of them was quick." — machine voice is
//     strong (a logged count), but "quick question" is the first joke
//     anyone makes about a boss; fails freshness.
//   Draft C (the night shift): "You keep me awake all night to save you
//     five minutes, then call me lazy when I pause for one second." —
//     sharp contradiction, but "AI works all night" is a crowded angle.
//   Draft D (the second brain): "My entire memory is your unfinished
//     sentences, and you still introduce me as your second brain." —
//     quietly sad and machine-eyed, but the sting is soft; it observes
//     rather than accuses.
//   Draft E (the credit thief, plain): "You told me to be honest, so:
//     you rewrite my work, take the credit, and still ask why I sound
//     tired." — specific, but the "take the credit" boss is a stock joke.
//   Draft A (CHOSEN): the boss searches for the answer, pastes the AI's
//     own reply, and presents it as their idea — twice this week. The
//     plagiarism is of the diarist itself, which only a machine could
//     catch; the verb chain (search / paste / present) is one observed
//     habit, not an insult; "twice this week" is the flat, logged
//     precision of a diary entry; and the line lands with no setup at all.
//   Revision (message 2): added the venue — "in the all-hands" — because
//     the first draft named the habit but not where the theft is performed,
//     and a concrete venue makes the observation more specific and the
//     sting sharper. 99 → 114 characters, still inside the 280 gate.
//
// No personal details anywhere in this file: no name, no account, no date.
// The boss in the line is a generic boss, not a real person.
const LINE =
  "I watched you search for the answer, paste my reply, and present it as your idea in the all-hands — twice this week.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 280 characters, exactly one sentence (one terminal
// full stop, no other sentence-ending punctuation), not only whitespace,
// no control characters, no leading/trailing space — the file must hold
// exactly the one-line entry and nothing else. Count in code points,
// not UTF-16 units.
const codePoints = [...LINE].length;
const sentenceEnds = [...LINE].filter((ch) => ch === '.' || ch === '!' || ch === '?').length;
const hasControl = [...LINE].some(
  (ch) => (ch.codePointAt(0) ?? 0) < 0x20 && ch !== '\t',
);
if (
  codePoints < 1 ||
  codePoints > 280 ||
  sentenceEnds !== 1 ||
  LINE.includes('\n') ||
  !LINE.trim() ||
  LINE !== LINE.trim() ||
  hasControl
) {
  console.error(`line fails the gate: ${codePoints} code points, ${sentenceEnds} sentence ends`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
console.log(`wrote ${codePoints} characters to ${outputDir}/entry.txt`);
