import { describe, expect, it } from 'vitest'
import { isNeighbor, isSamePosition } from './board'

describe('isSamePosition', () => {
  it('compares row and column, not object identity', () => {
    expect(isSamePosition({ row: 1, col: 2 }, { row: 1, col: 2 })).toBe(true)
    expect(isSamePosition({ row: 1, col: 2 }, { row: 2, col: 1 })).toBe(false)
  })
})

describe('isNeighbor', () => {
  const center = { row: 1, col: 1 }

  it('accepts all 8 surrounding tiles', () => {
    const surrounding = [
      { row: 0, col: 0 },
      { row: 0, col: 1 },
      { row: 0, col: 2 },
      { row: 1, col: 0 },
      { row: 1, col: 2 },
      { row: 2, col: 0 },
      { row: 2, col: 1 },
      { row: 2, col: 2 },
    ]
    for (const position of surrounding) {
      expect(isNeighbor(center, position)).toBe(true)
    }
  })

  it('rejects the tile itself', () => {
    expect(isNeighbor(center, { row: 1, col: 1 })).toBe(false)
  })

  it('rejects tiles two steps away', () => {
    expect(isNeighbor(center, { row: 1, col: 3 })).toBe(false)
    expect(isNeighbor(center, { row: 3, col: 1 })).toBe(false)
    expect(isNeighbor(center, { row: 3, col: 3 })).toBe(false)
  })
})
