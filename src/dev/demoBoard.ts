import type { GridSize } from '../config'
import type { Board } from '../utils/board'

// Temporary: a fixed board for building the UI, until real board generation exists.
// Smaller grids are its top-left corner, so every size has words to find:
//   4×4: տուն, գիրք, ջուր, արև, արևոտ
//   5×5: also մայր
//   6×6: also ծաղիկ, համակարգիչ
const DEMO_BOARD: Board = [
  ['տ', 'ու', 'ն', 'ա', 'հ', 'ա'],
  ['գ', 'ի', 'ր', 'մ', 'ա', 'մ'],
  ['ջ', 'ք', 'և', 'ո', 'կ', 'ա'],
  ['ու', 'ր', 'ա', 'տ', 'գ', 'ր'],
  ['մ', 'ա', 'յ', 'ր', 'ի', 'չ'],
  ['ծ', 'ա', 'ղ', 'ի', 'կ', 'ս'],
]

export function getDemoBoard(size: GridSize): Board {
  return DEMO_BOARD.slice(0, size).map((row) => row.slice(0, size))
}
