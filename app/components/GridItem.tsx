"use client"

import styles from "../styles/griditem.module.css";
import { useState, useEffect } from "react";

export default function GridItem({ 
  onClickHandler,
  isTarget
}: { 
  onClickHandler: () => void,
  isTarget: boolean
}) {
  const [hovered, setHovered] = useState<boolean>(false);

  return (
    <div
      className={styles.gridItem}
      style={{
        '--hovered': hovered ? 1 : 0
      } as React.CSSProperties}
      onClick={onClickHandler}
      onTouchStart={e => {
        e.preventDefault();
        setHovered(true);
      }}
      onTouchEnd={e => {
        e.preventDefault();
        setHovered(false);
        onClickHandler();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={styles.target}
        style={{
          '--is-shown': isTarget ? 1 : 0
        } as React.CSSProperties}
      />
    </div>
  );
}
