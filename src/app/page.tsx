import BrandHeader from "@/components/BrandHeader";
import CollectionSection from "@/components/CollectionSection";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page} id="top">
      <BrandHeader />
      <main>
        <CollectionSection />
      </main>
      <footer className={styles.footer} id="maison">
        <span>MATELOR · PARFUMS DE PEAU</span>
        <span>Composé avec intention, porté à votre façon.</span>
      </footer>
    </div>
  );
}
