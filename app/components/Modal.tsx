"use client"

import styles from "../styles/modal.module.css";
import { asset } from "../basePath";
import { useEffect } from "react";
import Mark from "./Mark";
import type { Level } from "../types";

export default function Modal({
  levels,
  onStartAgain
}: {
  levels: Level[],
  onStartAgain: () => void
}) {
  // Lock scrolling for as long as the modal is mounted.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    // The backdrop deliberately has no click handler — it only blocks the board.
    <div className={styles.backdrop}>
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="results-title"
      >
        <div className={styles.header}>
          <div
            className={styles.headerIcon}
            style={{
              '--graphic-src': `url(${asset("/graphics/results.svg")})`
            } as React.CSSProperties}
          />
          <div className={styles.title} id="results-title">Results</div>
        </div>

        <div className={styles.levels}>
          {levels.map((level, i) => (
            <div key={i} className={styles.levelRow}>
              <div className={styles.levelLabel}>Level {i + 1}</div>
              <div className={styles.marks}>
                {level.stages.map((stage, j) => (
                  <div key={j} className={styles.mark}>
                    <Mark passed={stage.passed === true} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footer}>
          <button
            type="button"
            className={styles.startAgain}
            style={{
              '--graphic-src': `url(${asset("/graphics/restart.svg")})`
            } as React.CSSProperties}
            onClick={onStartAgain}
          >
            Start again
          </button>
        </div>
      </div>
    </div>
  );
}
