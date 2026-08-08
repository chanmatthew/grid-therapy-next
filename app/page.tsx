"use client"

import styles from "./page.module.css";
import { useEffect, useState } from "react";
import RestartButton from "./components/RestartButton";
import GridItem from "./components/GridItem";
import Mark from "./components/Mark";
import Modal from "./components/Modal";
import SettingsButton from "./components/SettingsButton";
import SettingsModal from "./components/SettingsModal";
import {
  DEFAULT_LEVEL_SIZES,
  readLevelSizes,
  writeLevelSizes,
  clearLevelSizes
} from "./levelSizes";
import type { Level, LevelSize } from "./types";

const MAX_STAGES = 5;

function getRandomInt(max: number) {
  return Math.floor(Math.random() * Math.floor(max));
}

// Build a fresh copy every time so restarting never reuses mutated stage arrays.
function createLevels(sizes: LevelSize[]): Level[] {
  return sizes.map(({ rows, cols }) => ({
    rows,
    cols,
    stages: Array.from({ length: MAX_STAGES }, () => ({}))
  }));
}

// Never returns `previous`, so the target always moves between stages. Only the
// immediately preceding target is excluded — anything older can come round again.
function pickTarget(level: Level, previous: number | null = null): number {
  const total = level.rows * level.cols;
  const picked = getRandomInt(total);

  // The total > 1 guard stops a single-cell grid recursing forever.
  if (picked === previous && total > 1) {
    return pickTarget(level, previous);
  }

  return picked;
}

function logResults(levels: Level[]) {
  levels.forEach((level, i) => {
    const passed = level.stages.filter(stage => stage.passed).length;
    console.log(
      `Level ${i + 1} (${level.rows}x${level.cols}) — ${passed}/${level.stages.length} correct`,
      level.stages.map(stage => (stage.passed ? "Y" : "N"))
    );
  });
}

export default function Home() {
  const [levelSizes, setLevelSizes] = useState<LevelSize[]>(DEFAULT_LEVEL_SIZES);
  const [levels, setLevels] = useState<Level[]>(() => createLevels(DEFAULT_LEVEL_SIZES));
  const [currentLevel, setCurrentLevel] = useState<number>(0);
  const [currentStage, setCurrentStage] = useState<number>(0);
  const [target, setTarget] = useState<number | null>(null);
  const [finished, setFinished] = useState<boolean>(false);
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);

  const level = levels[currentLevel];

  // The grid container is sized off the largest level so cells stay square and
  // identically sized on every level.
  const maxRows = Math.max(...levelSizes.map(({ rows }) => rows));
  const maxCols = Math.max(...levelSizes.map(({ cols }) => cols));

  // Local storage is client-only, so the stored configuration can only be read
  // after mounting — reading it during render would make the prerendered HTML
  // disagree with hydration. Until then the defaults are on screen.
  useEffect(() => {
    const stored = readLevelSizes();

    if (stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLevelSizes(stored);
      setLevels(createLevels(stored));
    }
  }, []);

  // The first target has to be picked on the client: choosing it during render
  // would make the prerendered HTML disagree with hydration. Every later target
  // is picked in the click handler.
  useEffect(() => {
    if (target === null && !finished) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTarget(pickTarget(levels[currentLevel]));
    }
  }, [target, finished, levels, currentLevel]);

  const startGame = (sizes: LevelSize[]) => {
    setLevels(createLevels(sizes));
    setCurrentLevel(0);
    setCurrentStage(0);
    setTarget(null);
    setFinished(false);
  }

  const handleRestart = () => startGame(levelSizes);

  // A size change rebuilds every level, so the run in progress can't be kept.
  const handleLevelSizeChange = (index: number, size: LevelSize) => {
    const sizes = levelSizes.map((current, i) => (i === index ? size : current));

    writeLevelSizes(sizes);
    setLevelSizes(sizes);
    startGame(sizes);
  }

  const handleLevelSizesReset = () => {
    clearLevelSizes();
    setLevelSizes(DEFAULT_LEVEL_SIZES);
    startGame(DEFAULT_LEVEL_SIZES);
  }

  const handleItemClick = (index: number): void => {
    if (target === null || finished) return;

    const stages = level.stages.map((stage, i) =>
      i === currentStage ? { passed: index === target } : stage
    );
    const nextLevels = levels.map((l, i) =>
      i === currentLevel ? { ...l, stages } : l
    );
    setLevels(nextLevels);

    const isLastStage = currentStage === MAX_STAGES - 1;
    const isLastLevel = currentLevel === nextLevels.length - 1;

    if (isLastStage && isLastLevel) {
      setFinished(true);
      logResults(nextLevels);
      return;
    }

    if (isLastStage) {
      const nextLevel = currentLevel + 1;
      setCurrentLevel(nextLevel);
      setCurrentStage(0);
      setTarget(pickTarget(nextLevels[nextLevel], target));
    } else {
      setCurrentStage(currentStage + 1);
      setTarget(pickTarget(level, target));
    }
  }

  return (
    <main className={styles.main}>
      <section className={styles.infoContainer}>
        <div className={styles.levelContainer}>
          <div className={styles.levelTitle}>Level</div>
          <div className={styles.levelWrapper}>
            <div className={styles.level}>{currentLevel + 1}</div>
          </div>
        </div>
        <div className={styles.stageContainer}>
          <div className={styles.stagesTitle}>Stages</div>
          <div className={styles.attemptsContainer}>
            {level.stages.map((stage, i) => (
              <div key={i} className={styles.stage}>
                {stage.passed === undefined ? "" : <Mark passed={stage.passed} />}
              </div>
            ))}
          </div>
        </div>
        <RestartButton handler={handleRestart} />
      </section>

      <section className={styles.centerContent}>
        <div
          className={styles.gridContainer}
          style={{
            '--max-rows': maxRows,
            '--max-cols': maxCols
          } as React.CSSProperties}
        >
          <div
            className={styles.grid2}
            style={{
              '--grid-rows': level.rows,
              '--grid-cols': level.cols
            } as React.CSSProperties}
          >
            {Array.from({ length: level.rows * level.cols }, (_, i) => (
              <GridItem
                key={i}
                onClickHandler={() => handleItemClick(i)}
                isTarget={target === i}
              />
            ))}
          </div>
        </div>
      </section>

      <SettingsButton handler={() => setSettingsOpen(true)} />

      {finished && <Modal levels={levels} onStartAgain={handleRestart} />}

      {settingsOpen && (
        <SettingsModal
          levelSizes={levelSizes}
          onChange={handleLevelSizeChange}
          onReset={handleLevelSizesReset}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </main>
  );
}
