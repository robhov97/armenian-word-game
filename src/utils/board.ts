import type { Tile } from './alphabet'

export type Board = Tile[][]
export type Position = { row: number; col: number }

export function isSamePosition(a: Position, b: Position): boolean {
  return a.row === b.row && a.col === b.col
}

// True if two tiles touch, including diagonally. A tile is not its own neighbor.
export function isNeighbor(a: Position, b: Position): boolean {
  const rowDistance = Math.abs(a.row - b.row)
  const colDistance = Math.abs(a.col - b.col)
  return Math.max(rowDistance, colDistance) === 1
}
