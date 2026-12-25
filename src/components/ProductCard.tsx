import type { Perfume } from "@/data/perfumes";
import PerfumeBottle from "./PerfumeBottle";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  perfume: Perfume;
  position: string;
}

export default function ProductCard({ perfume, position }: ProductCardProps) {
  return (
    <article className={styles.card}>
      <figure className={styles.figure}>
        <div className={`${styles.artwork} ${styles[perfume.palette]}`}>
          <span className={styles.number}>{position}</span>
          <span className={styles.concentration}>Eau de parfum</span>
          <PerfumeBottle id={perfume.id} name={perfume.name} />
        </div>
        <figcaption className={styles.caption}>
          <div className={styles.titleRow}>
            <div>
              <p className={styles.volume}>Parfum d’auteur · {perfume.size}</p>
              <h2>{perfume.name}</h2>
            </div>
            <span className={styles.captionNumber}>{position}</span>
          </div>
          <p className={styles.description}>{perfume.description}</p>
          <ul className={styles.notes} aria-label={`Notes de ${perfume.name}`}>
            {perfume.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </article>
  );
}
