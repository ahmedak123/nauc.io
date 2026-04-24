export function getBossSprite(courseId: string, bossLevel: number) {
  if (courseId === "programming-basics") {
    return [
      "/assets/boss-syntax-slime.svg",
      "/assets/boss-logic-knight.svg",
      "/assets/boss-code-golem.svg",
      "/assets/boss-algorithm-dragon.svg",
      "/assets/boss-debug-demon.svg"
    ][bossLevel - 1] ?? "/assets/boss-syntax-slime.svg";
  }

  if (courseId === "english-basics") {
    return [
      "/assets/boss-word-imp.svg",
      "/assets/boss-logic-knight.svg",
      "/assets/boss-algorithm-dragon.svg",
      "/assets/boss-code-golem.svg",
      "/assets/boss-debug-demon.svg"
    ][bossLevel - 1] ?? "/assets/boss-word-imp.svg";
  }

  return [
    "/assets/boss-tycoon.svg",
    "/assets/boss-syntax-slime.svg",
    "/assets/boss-code-golem.svg",
    "/assets/boss-algorithm-dragon.svg",
    "/assets/boss-debug-demon.svg"
  ][bossLevel - 1] ?? "/assets/boss-tycoon.svg";
}
