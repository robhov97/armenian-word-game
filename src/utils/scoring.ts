// TODO: research on scoring
// Points by number of tiles. To change the scoring, edit only this table.
// Words longer than its last row score the same as the last row.
const POINTS_BY_TILE_COUNT: Record<number, number> = {
  3: 1,
  4: 2,
  5: 3,
  6: 5,
  7: 8,
  8: 13,
  9: 21,
  10: 34,
  11: 55,
  12: 89,
  13: 144,
  14: 233,
  15: 377,
  16: 610,
  17: 987,
  18: 1597,
  19: 2584,
  20: 4181,
}

const MAX_TILE_COUNT_IN_TABLE = Math.max(...Object.keys(POINTS_BY_TILE_COUNT).map(Number))

// Takes the number of tiles, not word.length: "տուն" is 4 characters but 3 tiles.
export function scoreWord(tileCount: number): number {
  return POINTS_BY_TILE_COUNT[Math.min(tileCount, MAX_TILE_COUNT_IN_TABLE)] ?? 0
}
