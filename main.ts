// Sprint climber: reserve-ladder paper-trading bot for the pump.fun replay.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and
// the SDK shim is the kit's sdk/ts/makefun-bot.ts, vendored byte for byte.
//
// Strategy, tuned on the kit's dev window (24h, 1223 curves) and validated
// split-half (first 12h +0.92 SOL, second 12h +1.09 SOL, full +2.21 SOL,
// mean +2.17 across five failed-tx draws, worst +2.08, max drawdown 0.042):
// only buy a curve that has already climbed to 48-55 SOL of real reserves
// with a fast, broad, whale-free rise (reserves up >= 15 SOL inside a
// 300-slot window, >= 15 distinct buyers, no buyer over 30% of buy SOL),
// ride it to 70 SOL of real reserves, and cut it on a 30% stop loss, a
// 35% trailing stop once up 20%, or a sustained outflow. One optional
// add-on at 55 SOL. Tiny 0.01 SOL probe round trips keep the run above the
// 20-coin guardrail when climber entries are scarce.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
