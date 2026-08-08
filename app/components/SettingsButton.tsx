"use client"

import styles from "../styles/settingsbutton.module.css";
import { asset } from "../basePath";

export default function SettingsButton({ handler }: { handler: () => void }) {
  return (
    <button
      type="button"
      className={styles.default}
      onClick={handler}
    >
      <span
        className={styles.icon}
        style={{
          '--graphic-src': `url(${asset("/graphics/settings.svg")})`
        } as React.CSSProperties}
      />
      <span className={styles.label}>Customize</span>
    </button>
  );
}
