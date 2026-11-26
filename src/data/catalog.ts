import { watches } from './watches'
import type { Watch } from '../types/watch'

export function getWatches(): readonly Watch[] {
  return watches
}
