"use client"

import styles from "../styles/restartbutton.module.css";
import { asset } from "../basePath";
import { useState, useEffect } from "react";

interface RestartButtonProps {
  handler: () => void
}

export default function RestartButton({ handler }: RestartButtonProps) {
  const [hovered, setHovered] = useState<boolean>(false);

  return (
    <div
      className={`${hovered && styles.hovered} ${styles.default}`}
      style={{ 
        '--graphic-src': `url(${asset("/graphics/restart.svg")})`,
        '--hovered': hovered
      } as React.CSSProperties}
      onClick={handler}
      onTouchStart={e => {
        e.preventDefault();
        setHovered(true);
      }}
      onTouchEnd={e => {
        e.preventDefault();
        setHovered(false);
        handler();
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    />
  );
}
