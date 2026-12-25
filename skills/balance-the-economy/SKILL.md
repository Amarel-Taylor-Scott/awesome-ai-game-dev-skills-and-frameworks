---
name: balance-the-economy
description: Play through prices and earnings with four kinds of players before anything is built. Use when a game has money, upgrades, a shop or anything that takes time to earn.
---

# Balance the economy

    node frameworks/schema-check/check.mjs example economy > economy.json
    node frameworks/economy/economy.mjs check economy.json
    node frameworks/economy/economy.mjs run economy.json

1. Write down what one earns, how long a round takes, and what things cost. Ten lines are enough.
2. Set limits as a player would feel them: minutes until the first thing, longest wait, how much money may be left at the end.
3. Look at all four players. The one who buys the cheapest at once and the one who saves for the dearest live in two different games.
4. If the wait is too long, change the earning before the price. People like getting more better than paying less.
5. Measure the real seconds of a round with real people, and put them in. Everything hangs on that number.

What happened to us: our own example failed its first check. After 23 of 40 minutes one owned everything, and money meant nothing for the rest. It looked fine to read.

What it cannot do: know whether earning is fun. And please do not use it to find the longest wait people will bear before they pay. We build no games like that.
