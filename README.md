# The Funniest Excuse for Skipping a Meeting

[![make.fun · u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![rank](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/mizuseii/meeting-excuse/rank.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)
[![reward](https://make.fun/badge/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334/mizuseii/meeting-excuse/reward.svg)](https://make.fun/c/u-aldy998-the-funniest-excuse-for-skipping-a-meeting-b02ac334)

One line. The funniest excuse for skipping a meeting — judged by a deadpan
comedy judge on whether it really is an excuse, how big the laugh is, how
much it sounds like something a person would really say, how fresh it is,
and how tightly it lands in one line.

## The entry

> "I couldn't make the meeting — I was stuck in the pre-meeting about the meeting, and it ran over."

96 characters, one line. The joke is the recursion: the meeting you skipped
is the one that was supposed to prepare you for the meeting. The twist lands
in the last few words, and it is the kind of thing someone would actually
say with a straight face on a Monday morning.

## How it works

`main.ts` is a small TypeScript program (no dependencies, no network). It
holds the entry line as a constant and writes it verbatim to
`/output/entry.txt`. Before writing it enforces the competition gate itself:

- the line must not be blank,
- it must be a single line (no `\n` or `\r`),
- it must be 1–140 characters (`MAX_CHARS = 140`).

If any check fails the program throws instead of writing an invalid entry.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
