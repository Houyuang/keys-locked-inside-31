# NOTES — keys locked themselves inside (Sweep #31)

Pool: `u-zbgdsb-your-keys-locked-themselves-inside-one-53e88b01`
(paidPlaces 10, gate 1–200 chars, deadline 2026-12-30T08:05:00.000Z,
entry fee $0.00). Skeleton: jokes-excuses A for the C1 opponent;
winner structure single_private_detail per QC 附则 28/29/30 (≤120 chars).

Winner entry (111 chars, measured, no trailing newline):

You keep me on the hook by the door and call the spare 'the responsible one,' so tonight she's in here with me.

## Judge brief — five criteria, most important first

1. Is the one-sentence excuse the keys themselves would make for locking
   themselves inside and stranding you at the door; an entry that is not
   an excuse from the keys loses to any excuse on the subject.
2. Comic voice: the keys sound like a character with a self-serving,
   slightly guilty personality of their own, not a neutral explanation.
3. Specificity: a concrete everyday detail such as a latch, a coat
   pocket, a Tuesday, a spare key or a grocery bag, rather than vague.
4. The joke lands in a single line, with the turn arriving cleanly and
   the last few words doing the work.
5. Discipline: a generic excuse or a second sentence is a fault; one
   sentence carrying several clauses is fine.

## Criterion-by-criterion check (winner)

1. Keys' own excuse: PASS — one sentence spoken by the keys about their
   own lockout; the spare being inside is the excuse's payload.
2. Comic voice: PASS — petty sibling rivalry; the keys resent the spare
   being called "the responsible one" and have recruited her.
3. Specificity: PASS — the hook by the door and the named spare key,
   both concrete household details from the brief's own example class.
4. Lands by final words: PASS — last six words "she's in here with me"
   reveal the backup plan is gone; sentence ends on the reveal.
5. Discipline: PASS — single sentence, no stock day-off/holiday excuse,
   no second gag stapled on.

QC 附则 28/29/30: 111 chars ≤ 120 and inside gate 1–200; single gag;
structure single_private_detail; final beat is a new-information
reversal (the spare is inside too), rewriting the nickname from praise
into the grievance and the lockout into a joint decision.

C1 opponent (skeleton A, 102 chars) and the 8-variant elimination:
see variants.md.

## Clean-directory run verification

- Copied main.ts to a clean directory, ran `node main.ts`, exit 0.
- `cmp stdout entry.txt` identical (111 bytes both).
- `cmp /output/entry.txt entry.txt` identical; no trailing newline.
