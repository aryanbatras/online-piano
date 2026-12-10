import { useKeyLayout } from './useKeyLayout';
import { PianoRow as PianoRowType } from '@/types/piano';

export function usePianoRow(row: PianoRowType) {
  return useKeyLayout(row);
}
