import { describe, expect, it } from 'vitest'
import { scoreWord } from './scoring'

describe('scoreWord', () => {
  it('scores words longer than the table the same as its last row', () => {
    expect(scoreWord(20)).toBeGreaterThan(0)
    expect(scoreWord(36)).toBe(scoreWord(20))
  })

  it('gives nothing below 3 tiles', () => {
    expect(scoreWord(2)).toBe(0)
  })
})
