import { getMetrikaController } from './metrika'

type PrintCvOptions = {
  print?: () => void
  track?: () => void
}

/**
 * Tracks the print goal without letting analytics failures block printing.
 */
export function printCv({ print, track }: PrintCvOptions = {}): void {
  try {
    if (track) {
      track()
    } else {
      getMetrikaController().trackPrintGoal()
    }
  } catch {
    // Analytics failures must never interrupt printing.
  }

  if (print) {
    print()
  } else {
    window.print()
  }
}
