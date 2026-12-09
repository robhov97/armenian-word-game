// The 39 tiles of the modern Armenian alphabet.
// "ու" and "և" are single tiles; the lone "ւ" never appears on its own.
export const TILES = [
  'ա', 'բ', 'գ', 'դ', 'ե', 'զ', 'է', 'ը', 'թ', 'ժ', 'ի', 'լ', 'խ', 'ծ', 'կ', 'հ', 'ձ', 'ղ', 'ճ',
  'մ', 'յ', 'ն', 'շ', 'ո', 'չ', 'պ', 'ջ', 'ռ', 'ս', 'վ', 'տ', 'ր', 'ց', 'ու', 'փ', 'ք', 'և', 'օ', 'ֆ',
] as const

export type Tile = (typeof TILES)[number]

// Splits a clean, lowercase dictionary word into tiles.
// Its only special case: "ո" followed by "ւ" is the single tile "ու".
//   "տուն" → ['տ', 'ու', 'ն']     "արև" → ['ա', 'ր', 'և']
export function tokenize(word: string): Tile[] {
  const chars = [...word]
  const tiles: Tile[] = []
  for (let i = 0; i < chars.length; i++) {
    if (chars[i] === 'ո' && chars[i + 1] === 'ւ') {
      tiles.push('ու')
      i++
    } else {
      tiles.push(chars[i] as Tile)
    }
  }
  return tiles
}
