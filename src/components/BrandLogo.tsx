import styles from "./BrandLogo.module.css";

export default function BrandLogo() {
  return (
    <a className={styles.brand} href="#top" aria-label="Matelor, accueil">
      <span className={styles.mark} aria-hidden="true">
        M
      </span>
      <span className={styles.wordmark}>matelor</span>
    </a>
  );
}
