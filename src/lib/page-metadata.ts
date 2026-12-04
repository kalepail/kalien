export const SITE_URL = "https://kalien.xyz";
export const SITE_NAME = "Kalien";

export const publicPageMetadata = {
  proofs: {
    subtitle: "Asteroids Run Proofs and Verification",
    description:
      "Track your Kalien proof jobs, verification states, and claim status in one place.",
    path: "/proofs",
  },
  leaderboard: {
    subtitle: "Verified Asteroids Leaderboard",
    description:
      "Explore rolling and all-time Kalien leaderboard rankings from proved, on-chain verified runs.",
    path: "/leaderboard",
  },
};

export function formatPageTitle(subtitle?: string): string {
  return subtitle ? `${subtitle} | ${SITE_NAME}` : SITE_NAME;
}
