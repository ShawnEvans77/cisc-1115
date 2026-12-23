// A whole number from min to max, both included.
export function randomInt(min: number, max: number): number {
  return min + Math.floor(Math.random() * (max - min + 1));
}

// Up to `count` of the items, chosen at random and left in their original order.
export function randomPick<T>(items: readonly T[], count: number): T[] {
  const picked = [...items];
  while (picked.length > count) picked.splice(randomInt(0, picked.length - 1), 1);
  return picked;
}
