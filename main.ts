/**
 * main.ts — BotArena entry point (Node 22)
 *
 * Copies game/ (the static game files) and screenshots/ to /output,
 * then writes /output/dossier.json using make.fun's game library.
 *
 * Run: node main.ts
 * The sandbox provides /output as the output directory.
 */

import { readdir, copyFile, writeFile, mkdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = join(fileURLToPath(import.meta.url), '..');

async function main() {
  const outputDir = '/output';
  const gameDir = join(__dirname, 'game');
  const screenshotsDir = join(__dirname, 'screenshots');

  // Ensure output directory exists
  try { await mkdir(outputDir, { recursive: true }); } catch {}

  // Copy game/ directory contents to /output/game/
  const gameFiles = await readdir(gameDir);
  for (const file of gameFiles) {
    await copyFile(join(gameDir, file), join(outputDir, 'game', file));
  }

  // Copy screenshots/ directory contents to /output/screenshots/
  const screenshotFiles = await readdir(screenshotsDir);
  for (const file of screenshotFiles) {
    await copyFile(join(screenshotsDir, file), join(outputDir, 'screenshots', file));
  }

  // Build dossier using make.fun's game library
  // The library is available as a global in the sandbox:
  //   buildDossier({ gameDir, screenshotsDir, entryPoint })
  //
  // Since the sandbox provides buildDossier, we import it from the
  // makefun-game module that the sandbox injects.
  const dossier = buildDossier({
    gameDir: 'game',
    screenshotsDir: 'screenshots',
    entryPoint: 'game/index.html',
    title: 'BotArena — Replayable Duel Arena for Autonomous Bots',
    description: 'A complete browser app where autonomous bot strategies compete in replayable sealed-bid duels. Includes 4 built-in bots (Sprint, Marge, Taktik, Zufall-fix), live arena with play/pause/step controls, replay mode, round-robin leaderboard, version comparison tool, and developer reference.',
    botNames: ['Sprint', 'Marge', 'Taktik', 'Zufall-fix'],
    duelRules: '30 sealed-bid orders per duel. Each order needs 1-5 capacity units, pays 8-28 points. Each bot starts with 24 capacity units. Bots submit hidden integer bids above cost (3/unit) and below price ceiling. Lowest valid bid wins; equal bids resolved by seat priority (top seat wins). Duel played twice with seats swapped.',
  });

  await writeFile(join(outputDir, 'dossier.json'), JSON.stringify(dossier, null, 2));

  console.log('BotArena entry ready in /output');
  console.log(`  game/: ${gameFiles.length} files`);
  console.log(`  screenshots/: ${screenshotFiles.length} files`);
  console.log('  dossier.json: written');
}

main().catch(err => {
  console.error('main.ts failed:', err);
  process.exit(1);
});
