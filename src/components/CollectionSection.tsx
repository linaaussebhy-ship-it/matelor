import { perfumes } from "@/data/perfumes";
import ProductCard from "./ProductCard";
import styles from "./CollectionSection.module.css";

export default function CollectionSection() {
  return (
    <section
      className={styles.collection}
      id="collection"
      aria-labelledby="collection-title"
    >
      <div className={styles.introduction}>
        <p className={styles.eyebrow}>
          Collection signature · 01—{String(perfumes.length).padStart(2, "0")}
        </p>
        <h1 id="collection-title">
          Une fragrance.
          <br />
          <em>Un souvenir.</em>
        </h1>
        <p className={styles.description}>
          Des sillages singuliers, imaginés pour accompagner les instants qui
          restent.
        </p>
      </div>

      <div className={styles.collectionHeading}>
        <h2>Les parfums</h2>
        <span>{String(perfumes.length).padStart(2, "0")} créations</span>
      </div>

      <div
        className={styles.rail}
        role="region"
        aria-label="Collection de parfums, faites défiler pour découvrir les produits"
        tabIndex={0}
      >
        {perfumes.map((perfume, index) => (
          <ProductCard
            key={perfume.id}
            perfume={perfume}
            position={`${String(index + 1).padStart(2, "0")} / ${String(
              perfumes.length,
            ).padStart(2, "0")}`}
          />
        ))}
      </div>

      <p className={styles.scrollHint}>
        <span>Faites glisser pour découvrir</span>
        <span aria-hidden="true">⟶</span>
      </p>
    </section>
  );
}
