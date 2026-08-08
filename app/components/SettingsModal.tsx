"use client"

import shell from "../styles/modal.module.css";
import styles from "../styles/settingsmodal.module.css";
import { asset } from "../basePath";
import { useEffect } from "react";
import { MIN_LEVEL_SIDE, MAX_LEVEL_SIDE, clampSide } from "../levelSizes";
import type { LevelSize } from "../types";

function Stepper({
  label,
  value,
  onChange
}: {
  label: string,
  value: number,
  onChange: (next: number) => void
}) {
  return (
    <div className={styles.size}>
      <div className={styles.stepper}>
        <button
          type="button"
          className={styles.step}
          aria-label={`Decrease ${label}`}
          disabled={value <= MIN_LEVEL_SIDE}
          onClick={() => onChange(clampSide(value - 1))}
        >
          −
        </button>
        <div className={styles.value}>{value}</div>
        <button
          type="button"
          className={styles.step}
          aria-label={`Increase ${label}`}
          disabled={value >= MAX_LEVEL_SIDE}
          onClick={() => onChange(clampSide(value + 1))}
        >
          +
        </button>
      </div>
    </div>
  );
}

export default function SettingsModal({
  levelSizes,
  onChange,
  onReset,
  onClose
}: {
  levelSizes: LevelSize[],
  onChange: (index: number, size: LevelSize) => void,
  onReset: () => void,
  onClose: () => void
}) {
  // Lock scrolling for as long as the modal is mounted.
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Kept separate from the scroll lock so a new onClose identity only re-binds
  // the listener, rather than releasing and re-taking the lock every render.
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    // Unlike the results modal this one is dismissable, so the backdrop closes
    // it. The panel stops the click so only the backdrop itself counts.
    <div className={shell.backdrop} onClick={onClose}>
      <div
        className={shell.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onClick={event => event.stopPropagation()}
      >
        <div className={shell.header}>
          <div
            className={shell.headerIcon}
            style={{
              '--graphic-src': `url(${asset("/graphics/settings.svg")})`
            } as React.CSSProperties}
          />
          <div className={shell.title} id="settings-title">Customize</div>
        </div>

        <div className={shell.levels}>
          {levelSizes.map((size, i) => (
            <div key={i} className={shell.levelRow}>
              <div className={shell.levelLabel}>Level {i + 1}</div>
              <div className={styles.controls}>
                <Stepper
                  label="Rows"
                  value={size.rows}
                  onChange={rows => onChange(i, { ...size, rows })}
                />
                <div className={styles.by}>+</div>
                <Stepper
                  label="Cols"
                  value={size.cols}
                  onChange={cols => onChange(i, { ...size, cols })}
                />
              </div>
            </div>
          ))}
        </div>

        <div className={styles.note}>
          * Changing a size resets the level back to 1.
        </div>

        <div className={shell.footer}>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.button}
              onClick={onReset}
            >
              Reset to Default
            </button>
            <button
              type="button"
              className={styles.button}
              onClick={onClose}
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
