import { describe, expect, it } from 'vitest'
import { TILES, tokenize } from './alphabet'

describe('TILES', () => {
  it('is the modern alphabet: ա to ֆ without a lone ւ, plus ու and և', () => {
    const first = 0x0561 // ա
    const last = 0x0586 // ֆ
    const range = Array.from({ length: last - first + 1 }, (_, i) =>
      String.fromCodePoint(first + i),
    )
    const expected = [...range.filter((c) => c !== 'ւ'), 'ու', 'և']

    expect([...TILES].sort()).toEqual(expected.sort())
  })
})

describe('tokenize', () => {
  it('reads ո followed by ւ as one ու tile', () => {
    expect(tokenize('տուն')).toEqual(['տ', 'ու', 'ն'])
  })

  it('keeps a plain ո as ո', () => {
    expect(tokenize('որդի')).toEqual(['ո', 'ր', 'դ', 'ի'])
  })

  it('reads և as one tile', () => {
    expect(tokenize('արև')).toEqual(['ա', 'ր', 'և'])
  })

  it('splits word-initial եվ into two tiles', () => {
    expect(tokenize('եվրո')).toEqual(['ե', 'վ', 'ր', 'ո'])
  })
})
