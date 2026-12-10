import { PianoRow as PianoRowType } from '@/types/piano';

export function useKeyLayout(row: PianoRowType) {
  const whiteKeys = row.keys
    .filter((key) => key.type === 'white')
    .sort((a, b) => a.position - b.position);

  const blackKeys = row.keys
    .filter((key) => key.type === 'black')
    .sort((a, b) => a.position - b.position);

  const getBlackKeyStyle = (blackKey: PianoRowType['keys'][number]) => {
    const whiteKeyIndex = whiteKeys.findIndex((whiteKey) => whiteKey.position > blackKey.position);
    const boundary = whiteKeyIndex === -1 ? whiteKeys.length : whiteKeyIndex;

    return {
      left: `${(boundary / whiteKeys.length) * 100}%`,
      width: `${(100 / whiteKeys.length) * 0.62}%`,
    };
  };

  return {
    whiteKeys,
    blackKeys,
    getBlackKeyStyle,
  };
}
