export type TechHuntLevel = {
  level: number;
  route: string;
  clue: string;
  question?: string;
  answer?: string | string[];
};

export type TechHuntRouteDoc = {
  levels: TechHuntLevel[];
  totalLevels: number;
};

export function normalizeTechHuntAnswer(value: string) {
  const trimmed = String(value ?? "")
    .trim()
    .toLowerCase();
  if (!trimmed) return "";

  const collapsed = trimmed.replace(/[^a-z0-9]+/g, "");
  return collapsed || trimmed;
}

export function normalizeTechHuntAnswers(value?: string | string[] | null) {
  return (Array.isArray(value) ? value : [value || ""])
    .map((entry) => normalizeTechHuntAnswer(entry))
    .filter(Boolean);
}

export function getChallengeForLevel(
  routeDoc: TechHuntRouteDoc,
  levelNumber: number,
) {
  return routeDoc.levels.find((entry) => entry.level === levelNumber) || null;
}

export function isQuestionPending(team: any, currentLevel: number) {
  return (
    Number(team?.questionLevel || 0) === Number(currentLevel) &&
    Boolean(team?.questionUnlockedFor)
  );
}

export function isQuestionUnlockedForMember(
  team: any,
  currentLevel: number,
  email: string,
) {
  return (
    isQuestionPending(team, currentLevel) &&
    String(team.questionUnlockedFor || "")
      .toLowerCase()
      .trim() ===
    String(email || "")
      .toLowerCase()
      .trim()
  );
}

/**
 * Returns team members deduplicated by normalized lowercase email.
 */
export function getUniqueTeamMembers<
  T extends { name?: string; email?: string },
>(members: T[] = []): T[] {
  const seen = new Set<string>();
  const unique: T[] = [];
  for (const member of members) {
    const normalizedEmail = String(member?.email || "")
      .toLowerCase()
      .trim();
    if (!normalizedEmail || seen.has(normalizedEmail)) continue;
    seen.add(normalizedEmail);
    unique.push(member);
  }
  return unique;
}
