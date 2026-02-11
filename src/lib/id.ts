export function createShortId(): string {
  const seed = Math.random().toString(36).slice(2, 10);
  const stamp = Date.now().toString(36).slice(-4);
  return `${seed}${stamp}`.slice(0, 10);
}
