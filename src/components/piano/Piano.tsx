import { useMemo } from "react";
import { pianoRows } from "@/data/pianoData";
import { useAudioRecorder } from "@/hooks/audio/useAudioRecorder";
import { usePianoUI, usePianoSystem } from "@/hooks/piano";
import styles from "@/styles/Piano.module.css";
import { PianoRow } from "./row";

export default function Piano() {
  const { activeKeys, handleKeyPressed, handleKeyReleased } = usePianoSystem();
  const { toggleKeyMap, showKeyMap } = usePianoUI();
  const { toggleRecord, isRecording } = useAudioRecorder();

  const rows = useMemo(
    () =>
      pianoRows.map((row) => (
        <PianoRow
          key={row.rowNumber}
          row={row}
          activeKeys={activeKeys}
          onPressed={handleKeyPressed}
          onReleased={handleKeyReleased}
          showKeyboardMappings={showKeyMap}
        />
      )),
    [activeKeys, handleKeyPressed, handleKeyReleased, showKeyMap],
  );

  return (
    <main className={styles.pianoContainer}>
      <header className={styles.pianoHeader}>
        <h1 className={styles.pianoTitle}>Piano</h1>
        <div className={styles.toggleContainer}>
          <button className={styles.toggleButton} onClick={toggleKeyMap}>
            {showKeyMap ? "Hide" : "Show"} keys
          </button>
          <button className={styles.toggleButton} onClick={toggleRecord}>
            {isRecording ? "Stop" : "Start"} recording
          </button>
        </div>
      </header>

      <div className={styles.piano}>{rows}</div>

      <p className={styles.hint}>
        Play with your computer keyboard. Hold Shift for sharps.
      </p>
    </main>
  );
}
