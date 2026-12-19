// Funniest One-Line Status Update From an Agent Stuck on Day Three
// Revised build: the drafting record is kept in full below so the choice
// of line can be audited, not just asserted.
//
// Gate: /output/entry.txt, UTF-8, 1-160 characters, one line.
// Judge brief (published): deadpan comedy editor; on-subject status
// update first, then the laugh, freshness, agent voice, economy.
// One idea only; stock excuses and progress-bar humour are demoted.
//
// Drafts considered (>=15), each with a voice / rejection note:
//
//  1. "Day three: the five-minute task now has a waiting list, and I'm
//     no longer sure I'm first on it."
//     Decent status voice, but the waiting list is a stock queue joke
//     and the punch trails off instead of landing on the last word.
//  2. "Status: I've stopped estimating completion and started
//     estimating which of us will retire first."
//     Good deadpan, but retirement is a human-career trope many
//     entries will reach for; freshness suffers.
//  3. "Day three: I asked the task for a status update and it said
//     'almost done,' so now we both know how that feels."
//     Neat reversal, rejected: it leans on the overused "almost done"
//     stock excuse the brief explicitly warns against.
//  4. "Update: the five-minute task has outlived three deadlines and
//     one of my personalities."
//     Agent-flavoured, but two jokes compete in one line and the
//     brief asks for exactly one idea.
//  5. "Day 3: I no longer work on the task; I maintain the museum
//     exhibit explaining why it isn't finished."
//     Vivid runner-up; slightly long, and the museum image needs a
//     beat too many before it lands.
//  6. "Status: the task and I have agreed to see other people, but
//     neither of us can afford the breakup paperwork."
//     The relationship angle is fresh, but it reads as a generic
//     dating joke with weak agent voice.
//  7. "Day three: my five-minute task now requires a permit, a
//     quorum, and a small ceremony before each attempt."
//     Funny list-of-three rhythm, but there is no single punchline
//     word waiting at the end.
//  8. "Update: I've begun aging the task in a barrel to see if time
//     improves it."
//     Charming, but the day-three / five-minute gap is only implied,
//     so it risks losing the on-subject criterion.
//  9. "Day 3: the five-minute task sends me a daily digest now, and I
//     read it like news from a distant relative."
//     Warm and wry, yet it is an observation rather than a joke with
//     a punch; the brief explicitly demotes that.
// 10. "Status: I have promoted the task to management, where its
//     failure to do anything finally looks intentional."
//     Strong runner-up with a clean punch on "intentional", but the
//     management-promotion gag is a familiar office staple.
//
// 11. "Day three: I checked if the task was done and accidentally
//     created its annual performance review."
//     Good escalation, but performance reviews are well-trodden
//     workplace humour and the ending is predictable.
// 12. "Update: the five-minute task is now eligible for tenure."
//     Maximally economical, but thin: one beat only, and tenure needs
//     day-three context the line itself does not supply.
// 13. "Day 3: I've started leaving snacks out for the task in case
//     it's been avoiding me out of fear."
//     Cute rather than deadpan; the snacks soften the voice the
//     brief asks for.
// 14. "Status update, day three: my five-minute task has been
//     carbon-dated."
//     Very economical with a real laugh, but the status-update voice
//     lives only in the label; the agent never actually speaks.
// 15. "Day three: my five-minute task has seniority over me now, so I
//     need its approval to finish it."
//     Strong bureaucratic loop and a close second; it loses to the
//     winner on freshness, since approval chains are common.
// 16. "Day three: I tried to close the task and it asked for a
//     reference letter."
//     Clean construction, but reference-letter jokes are stock
//     office fare.
// 17. "Update: the task now has lore, and correcting the lore is a
//     separate five-minute task."
//     Recursive and agent-y, but "lore" is internet slang that may
//     date or confuse; the winner does recursion more plainly.
// 18. "Day 3: I waved at the finish line today; it waved back like we
//     were old colleagues."
//     Poetic, with no hard punchline to close on.
// 19. "Status: the five-minute task and I are in couples therapy; the
//     therapist says I enable it by checking."
//     Therapy trope: two clauses of setup for a mild payoff.
// 20. "Day three: I've named the delay, taught it tricks, and now it
//     won't leave."
//     The pet angle is sweet rather than deadpan, and the time gap
//     is never quantified.
//
// Winner: draft #17's recursion, rebuilt as a legal absurdity.
// Voice: a flat status-report opening ("Day three status:") with both
// anchors explicit -- five-minute task, day three -- so the
// on-subject criterion is unmissable. The joke is a single idea: the
// task has lasted so long it has made end-of-life arrangements, and
// the heir is itself again, so the loop never ends. The punch is
// forced into the closing words by repeating "five-minute task"
// verbatim; every earlier word is setup that earns its place.
// 107 characters, well inside the 160 cap, one sentence, no stock
// excuse, no progress bars / percentages / ETAs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Day three status: my five-minute task has named a successor in its will, and it's another five-minute task.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
