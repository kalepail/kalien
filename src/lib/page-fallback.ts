// Static HTML placed inside <div id="root"> at build time, so crawlers and
// no-JS visitors get a heading and summary. createRoot replaces it on mount.
// Only vite.config.ts imports this; it is not part of the client bundle.

const nav = `<nav aria-label="Kalien pages"><a href="/">Play</a> · <a href="/proofs">Proofs</a> · <a href="/leaderboard">Leaderboard</a></nav>`;

export const homeFallbackHtml = `<main>
<h1>Kalien: deterministic Asteroids with verifiable on-chain scores</h1>
<p>Kalien is a competitive Asteroids game in the browser. Every run uses a shared seed and records a tape of your inputs. A RISC Zero prover replays the tape, and a Soroban contract on Stellar verifies the Groth16 proof before your score counts.</p>
<h2>How a run becomes a verified score</h2>
<ol>
<li>Play a run. The game records your inputs for the current seed window.</li>
<li>Submit the tape. The gateway binds it to your Stellar address and seed window.</li>
<li>The prover replays the run inside the zkVM and produces a proof.</li>
<li>The Kalien contract on Stellar verifies the proof and records your best score.</li>
</ol>
${nav}
</main>`;

export const pageFallbackHtml: Record<string, string> = {
  "/proofs": `<main>
<h1>Asteroids run proofs and verification</h1>
<p>Track your Kalien proof jobs in one place: submitted tapes, prover progress, on-chain verification on Stellar, and claim status for each run.</p>
${nav}
</main>`,
  "/leaderboard": `<main>
<h1>Verified Asteroids leaderboard</h1>
<p>Rolling and all-time Kalien rankings. Every listed score comes from a run that was replayed by the RISC Zero prover and verified on-chain by the Kalien contract on Stellar.</p>
${nav}
</main>`,
};
