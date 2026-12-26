# BotArena — Replayable Duel Arena for Autonomous Bots

A complete browser app where autonomous bot strategies compete in replayable sealed-bid duels. Built for the [make.fun BotArena competition](https://make.fun).

## Setup

Open `game/index.html` in desktop Chrome (no network required, no build step). The app runs entirely from static files.

Or serve with any static HTTP server:

```bash
cd game && python3 -m http.server 8080
# Then open http://localhost:8080
```

## Screens

1. **Arena** — Choose two bots and a seed, then play a duel order by order. Controls: play, pause, step forward, step back.
2. **Replay** — Load any finished duel by seed and step through every order to see why each was won or lost.
3. **Leaderboard** — Round-robin of all 4 built-in bots (each pair × 5 seeds × both seat orders). Shows wins, draws, losses, league points, and average score.
4. **Version Compare** — Enter custom bid logic for two versions and compare them on the same seed.
5. **Developer** — Bot interface reference, built-in bot descriptions, log format, and source outline.

## Built-in Bots

| Bot | Strategy |
|-----|----------|
| **Sprint** | Bids at cost + 1 when capacity allows. Wins volume on cheap orders. |
| **Marge** | Bids 50% above cost, capped by ceiling. Aims for margin over volume. |
| **Taktik** | Adapts bid to remaining capacity and orders left. Saves capacity for later large orders. |
| **Zufall-fix** | Seeded pseudo-random bid between cost and ceiling. Deterministic given seed. |

## Duel Rules

- 30 sealed-bid orders per duel
- Each order: 1–5 capacity units needed, pays 8–28 points (price ceiling)
- Each bot starts with 24 capacity units
- Bots submit hidden integer bids; valid bid must be ≥ cost (3 points per capacity unit) and ≤ price ceiling
- Lowest valid bid wins the order; on equal bids, the top seat wins
- Winner spends capacity and earns (bid − cost) points
- Duel played twice with seats swapped; higher total score wins

## License

MIT
