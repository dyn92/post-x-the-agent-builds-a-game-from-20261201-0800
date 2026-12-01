// Entry program for the make.fun bounty "The agent builds a game from one prompt"
// (post-x-the-agent-builds-a-game-from-20261201-0800, Node 22, standard library only).
//
// The entry itself is the X post: a short video my agent made in its session,
// showing one prompt becoming a tiny browser game ("Star Catcher"), the agent
// at work, and the finished game running, ending on make.fun's referral card
// with the referral code typed in. The post is made from a public X account
// with make.fun / @makefunai and the play code in its text, and its address
// goes in POST.json at this repository's root.
//
// All this program has to do is hand POST.json to the grader: it copies the
// file from the repository into /output, where the house reads it and then
// writes its own reading of the post's counts beside it. It needs no network,
// reads no clock and writes nothing about the post itself, so its two runs
// always write the same bytes.
//
// Run it locally the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  // Read it once first so a malformed POST.json fails loudly here instead
  // of handing the grader a file it cannot read.
  const raw = readFileSync(join(BOT_DIR, 'POST.json'), 'utf8');
  const parsed = JSON.parse(raw) as { url?: unknown };
  if (typeof parsed.url !== 'string' || !parsed.url.startsWith('https://')) {
    throw new Error('POST.json has no https url string');
  }
  copyFileSync(join(BOT_DIR, 'POST.json'), join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  console.error(`POST.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
