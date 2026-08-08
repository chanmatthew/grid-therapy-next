import styles from "../styles/mark.module.css";

export default function Mark({ passed }: { passed: boolean }) {
  return <div className={passed ? styles.checkmark : styles.cross} />;
}
