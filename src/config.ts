export const APP_NAME = 'armenian-word-game'

export const GRID_SIZES = [4, 5, 6] as const
export type GridSize = (typeof GRID_SIZES)[number]

export const MIN_WORD_LENGTHS = [3, 4, 5] as const
export type MinWordLength = (typeof MIN_WORD_LENGTHS)[number]

export const DURATIONS_SEC = [60, 120, 180, 300] as const
export type DurationSec = (typeof DURATIONS_SEC)[number]

export type Settings = {
  gridSize: GridSize
  minWordLength: MinWordLength
  durationSec: DurationSec
}

export const DEFAULT_SETTINGS: Settings = { gridSize: 4, minWordLength: 3, durationSec: 180 }
