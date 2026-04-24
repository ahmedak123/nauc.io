export type PlayerProgress = {
  username: string;
  xp: number;
  wins: number;
  trophies: string[];
};

const KEY = "naucio-progress";

export function getProgress(): PlayerProgress {
  if (typeof window === "undefined") {
    return { username: "Player", xp: 0, wins: 0, trophies: [] };
  }

  const raw = localStorage.getItem(KEY);
  if (!raw) return { username: "Player", xp: 0, wins: 0, trophies: [] };

  try {
    return JSON.parse(raw) as PlayerProgress;
  } catch {
    return { username: "Player", xp: 0, wins: 0, trophies: [] };
  }
}

export function saveProgress(progress: PlayerProgress) {
  localStorage.setItem(KEY, JSON.stringify(progress));
}

export function addWin(xp: number, trophyId: string) {
  const progress = getProgress();
  const trophies = Array.from(new Set([...progress.trophies, trophyId]));

  saveProgress({
    ...progress,
    xp: progress.xp + xp,
    wins: progress.wins + 1,
    trophies
  });
}
