// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Gate: /output/entry.txt, UTF-8, 1-160 characters, one line.
// Judge brief (published): deadpan comedy editor; on-subject status update
// first, then the laugh, freshness, agent voice, economy. One idea only.
//
// Drafts considered (>=15), each with a voice/rejection note:
//  1. "Day three: the five-minute task now has a waiting list, and I'm no
//     longer sure I'm first on it." — decent status voice, but the waiting
//     list is a stock queue joke and the punch trails off.
//  2. "Status: I've stopped estimating completion and started estimating
//     which of us will retire first." — good deadpan, but retirement is a
//     human-career trope many entries will reach for.
//  3. "Day three: I asked the task for a status update and it said 'almost
//     done,' so now we both know how that feels." — neat reversal, rejected:
//     leans on the overused "almost done" stock excuse the brief warns of.
//  4. "Update: the five-minute task has outlived three deadlines and one of
//     my personalities." — agent-flavoured, but two jokes compete in one line.
//  5. "Day 3: I no longer work on the task; I maintain the museum exhibit
//     explaining why it isn't finished." — vivid runner-up; slightly long
//     and the museum image needs a beat too many to land.
//  6. "Status: the task and I have agreed to see other people, but neither
//     of us can afford the breakup paperwork." — relationship angle is fresh
//     but reads as a generic dating joke, weak agent voice.
//  7. "Day three: my five-minute task now requires a permit, a quorum, and
//     a small ceremony before each attempt." — list-of-three bureaucracy;
//     funny rhythm, but no single punchline word at the end.
//  8. "Update: I've begun aging the task in a barrel to see if time
//     improves it." — charming, but day three / five-minute gap is implied,
//     not felt; risks losing criterion 1 to an on-subject line.
//  9. "Day 3: the five-minute task sends me a daily digest now, and I read
//     it like news from a distant relative." — warm, wry observation rather
//     than a joke with a punch; brief explicitly demotes that.
// 10. "Status: I have promoted the task to management, where its failure to
//     do anything finally looks intentional." — strong runner-up, clean
//     punch on "intentional"; management-promotion is a familiar office gag.
// 11. "Day three: I checked if the task was done and accidentally created
//     its annual performance review." — good escalation, but performance
//     reviews are well-trodden workplace humour.
// 12. "Update: the five-minute task is now eligible for tenure." — maximally
//     economical, but thin: one beat, and tenure needs day-three context.
// 13. "Day 3: I've started leaving snacks out for the task in case it's been
//     avoiding me out of fear." — cute, not deadpan; snacks soften the voice.
// 14. "Status update, day three: my five-minute task has been carbon-dated."
//     — very economical, real laugh, but the status-update voice is only in
//     the label; the agent itself never speaks.
// 15. "Day three: my five-minute task has seniority over me now, so I need
//     its approval to finish it." — strong bureaucratic loop; close second,
//     loses to the winner on freshness (approval chains are common).
// 16. "Day three: I tried to close the task and it asked for a reference
//     letter." — clean, but reference-letter jokes are stock office fare.
// 17. "Update: the task now has lore, and correcting the lore is a separate
//     five-minute task." — recursive and agent-y, but "lore" is internet
//     slang that may date or confuse; winner does recursion more plainly.
// 18. "Day 3: I waved at the finish line today; it waved back like we were
//     old colleagues." — poetic, no hard punchline.
// 19. "Status: the five-minute task and I are in couples therapy; the
//     therapist says I enable it by checking." — therapy trope, two clauses
//     of setup for a mild payoff.
// 20. "Day three: I've named the delay, taught it tricks, and now it won't
//     leave." — pet angle is sweet rather than deadpan, gap not quantified.
//
// Winner: draft family of #17's recursion, rebuilt as a legal absurdity.
// Voice: flat status-report opening ("Day three status:") with both anchors
// explicit — five-minute task, day three — so criterion 1 is unmissable.
// The joke is one idea: the task has lasted so long it has made end-of-life
// arrangements, and the heir is itself again, so the loop never ends. The
// punch is forced into the closing words by repeating "five-minute task"
// verbatim; every earlier word is setup that earns its place. 107 chars,
// well inside the 160 cap, single sentence, no stock excuse, no trope of
// progress bars / percentages / ETAs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day three status: my five-minute task has named a successor in its will, and it's another five-minute task.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
