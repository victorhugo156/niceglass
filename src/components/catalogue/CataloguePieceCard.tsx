import type { CataloguePiece } from "@/lib/catalogue";

type CataloguePieceCardProps = {
  piece: CataloguePiece;
};

export default function CataloguePieceCard({ piece }: CataloguePieceCardProps) {
  const framed = piece.fit === "contain" && piece.artwork;

  return (
    <article className="catalogue-card">
      <div className="catalogue-card__media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={
            framed
              ? "catalogue-card__artwork"
              : "catalogue-card__artwork catalogue-card__artwork--cover"
          }
          src={piece.imageSrc}
          alt={piece.imageAlt}
          style={framed ? piece.artwork : undefined}
        />
        {piece.masks?.map((mask) => (
          <span
            key={`${mask.left}-${mask.top}-${mask.width}`}
            className="catalogue-card__mask"
            style={mask}
            aria-hidden="true"
          />
        ))}
      </div>
      <div className="catalogue-card__body">
        <div className="catalogue-card__name-row">
          <h2 className="catalogue-card__name">{piece.name}</h2>
          <p className="catalogue-card__price">{piece.priceLabel}</p>
        </div>
        <p className="catalogue-card__collection">{piece.collection}</p>
        <button
          type="button"
          className="catalogue-card__quick-view"
          aria-disabled="true"
          title="Preview is not available yet"
        >
          Quick view
          <span className="sr-only">
            {" "}
            for {piece.name}. This control does not open a preview yet.
          </span>
        </button>
      </div>
    </article>
  );
}
