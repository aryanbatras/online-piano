import { memo, useMemo, useCallback } from 'react';
import { PianoRowProps } from "@/types/piano";
import { usePianoRow } from "@/hooks/piano/row";
import styles from "@/styles/Piano.module.css";
import { PianoKey } from "../key";

export const PianoRow = memo(({ row, activeKeys, onPressed, onReleased, showKeyboardMappings }: PianoRowProps) => {
  const { whiteKeys, blackKeys, getBlackKeyStyle } = usePianoRow(row);

  const isKeyActive = useCallback((keyId: number) => {
    return activeKeys.has(keyId);
  }, [activeKeys]);

  const memoizedWhiteKeys = useMemo(() =>
    whiteKeys.map((pianoKey) => (
      <PianoKey
        key={pianoKey.id}
        pianoKey={pianoKey}
        isActive={isKeyActive(pianoKey.id)}
        onPressed={onPressed}
        onReleased={onReleased}
        showKeyboardMappings={showKeyboardMappings}
      />
    )), [whiteKeys, isKeyActive, onPressed, onReleased, showKeyboardMappings]
  );

  const memoizedBlackKeys = useMemo(() =>
    blackKeys.map((pianoKey) => (
      <PianoKey
        key={pianoKey.id}
        pianoKey={pianoKey}
        isActive={isKeyActive(pianoKey.id)}
        onPressed={onPressed}
        onReleased={onReleased}
        showKeyboardMappings={showKeyboardMappings}
        style={getBlackKeyStyle(pianoKey)}
      />
    )), [blackKeys, isKeyActive, onPressed, onReleased, showKeyboardMappings, getBlackKeyStyle]
  );

  return (
    <div className={styles.pianoRow}>
      <div className={styles.keysContainer}>
        {memoizedWhiteKeys}
        {memoizedBlackKeys}
      </div>
    </div>
  );
});

PianoRow.displayName = 'PianoRow';
