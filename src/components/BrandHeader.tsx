import BrandLogo from "./BrandLogo";
import styles from "./BrandHeader.module.css";

export default function BrandHeader() {
  return (
    <header className={styles.header}>
      <BrandLogo />
      <span className={styles.signature}>Parfums de peau</span>
      <nav className={styles.navigation} aria-label="Navigation principale">
        <a href="#collection">
          La collection <span aria-hidden="true">↘</span>
        </a>
        <a className={styles.aboutLink} href="#maison">
          La maison
        </a>
      </nav>
    </header>
  );
}
