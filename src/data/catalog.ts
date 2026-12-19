import catalogData from '../../docs/data.json'
import { watches } from './watches'
import type { Watch } from '../types/watch'

export const catalogUpdatedAt = catalogData.updatedAt

export function getWatches(): readonly Watch[] {
  return watches
}
