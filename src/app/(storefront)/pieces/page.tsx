import type { Metadata } from "next";
import CataloguePieceCard from "@/components/catalogue/CataloguePieceCard";
import { catalogueCollections, cataloguePieces } from "@/lib/catalogue";
import "@/styles/catalogue.css";

export const metadata: Metadata = {
  title: "Pieces — Nice Glass",
  description:
    "Handmade stained-glass suncatchers, each cut and soldered by hand.",
};

export default function PiecesPage() {
  return (
    <main className="catalogue">
      <header className="catalogue__intro">
        <h1 className="catalogue__title">Pieces</h1>
        <p className="catalogue__lede">
          <span className="catalogue__lede-short">
            Handmade stained-glass suncatchers.
          </span>
          <span className="catalogue__lede-full">
            Handmade stained-glass suncatchers, each cut and soldered by hand.
          </span>
        </p>
      </header>

      <nav className="catalogue__filters" aria-labelledby="catalogue-filters-heading">
        <h2 id="catalogue-filters-heading" className="sr-only">
          Collections
        </h2>
        <p id="catalogue-filter-status" className="sr-only">
          Collection filters are shown for the layout. Choosing one does not
          change the pieces yet. Every piece is shown.
        </p>
        <ul
          className="catalogue__filter-list"
          aria-describedby="catalogue-filter-status"
        >
          {catalogueCollections.map((collection) => (
            <li key={collection.id}>
              <button
                type="button"
                className={
                  collection.current
                    ? "catalogue__filter catalogue__filter--current"
                    : "catalogue__filter"
                }
                aria-disabled="true"
                aria-current={collection.current ? "true" : undefined}
                title="Does not filter yet"
              >
                {collection.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="catalogue__grid">
        {cataloguePieces.map((piece) => (
          <li key={piece.id}>
            <CataloguePieceCard piece={piece} />
          </li>
        ))}
      </ul>
    </main>
  );
}
