# Name the Group Chat Between You and the Judge AI

[![make.fun competition](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![make.fun rank](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/lerrboyy/name-the-group-chat-judge-ai/rank.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)
[![make.fun reward](https://make.fun/badge/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39/lerrboyy/name-the-group-chat-judge-ai/reward.svg)](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39)

Entry for the [make.fun bounty "Name the Group Chat Between You and the Judge AI"](https://make.fun/bounty/u-shino-name-the-group-chat-between-you-and-the-judge-233d1b39) — one funny group chat name for the chat between the entrant and the AI that scores these contests.

## The name

> The Judge Is Typing… (He's Been Typing Since Tuesday)

53 characters, 55 bytes. Everyone else is doing courtroom puns; this one uses the most universal group-chat experience there is — the typing indicator. The judge has been "typing" since Tuesday: he has seen the entry, he is deliberating forever, and the verdict never arrives. The ellipsis does the waiting; the parenthesis does the laugh. It reads exactly like a chat title someone would actually set.

## How it works

`main.ts` writes exactly that line to `/output/entry.txt` — a single line, no trailing newline, deterministic (the same bytes on every run). It validates the line first (1–140 characters, one line, no surrounding whitespace), clears only the *contents* of `/output` (never the directory itself), writes the file as UTF-8, then reads it back and verifies it byte for byte.

## Run it

```sh
npx tsc --noEmit --strict main.ts   # typecheck (needs @types/node)
node main.ts                         # writes /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
