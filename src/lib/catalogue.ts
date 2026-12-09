/**
 * Static catalogue used by the Pieces page.
 *
 * The five pieces, collection names, and AUD labels are taken from the
 * approved Figma frames. The review notes on that file say the prices and
 * working product names are for design review. They are not an approved
 * price list, and nothing here is connected to stock or checkout.
 */

export type ArtworkBox = {
  left: string;
  top: string;
  width: string;
  height: string;
};

export type CataloguePiece = {
  id: string;
  name: string;
  collection: string;
  priceLabel: string;
  imageSrc: string;
  imageAlt: string;
  fit: "contain" | "cover";
  artwork?: ArtworkBox;
  masks?: ArtworkBox[];
};

export type CatalogueCollection = {
  id: string;
  label: string;
  current: boolean;
};

export const catalogueCollections: CatalogueCollection[] = [
  { id: "all", label: "All", current: true },
  { id: "cute", label: "Cute", current: false },
  { id: "foodie", label: "Foodie", current: false },
  { id: "celestial", label: "Celestial", current: false },
  { id: "protection", label: "Protection", current: false },
  { id: "geometry", label: "Geometry", current: false },
];

export const cataloguePieces: CataloguePiece[] = [
  {
    id: "frog",
    name: "Frog",
    collection: "Cute",
    priceLabel: "A$40",
    imageSrc: "/images/catalogue/frog.png",
    imageAlt: "Frog stained-glass suncatcher hanging from a chain",
    fit: "contain",
    artwork: { left: "6.5%", top: "20.98%", width: "87%", height: "58.04%" },
    masks: [{ left: "7.92%", top: "21.44%", width: "13.6%", height: "6.12%" }],
  },
  {
    id: "sushi",
    name: "Sushi",
    collection: "Foodie",
    priceLabel: "A$48",
    imageSrc: "/images/catalogue/sushi.png",
    imageAlt: "Shrimp sushi stained-glass suncatcher hanging from a chain",
    fit: "contain",
    artwork: { left: "6.5%", top: "17.57%", width: "87%", height: "64.85%" },
    masks: [
      { left: "12.15%", top: "17.57%", width: "18.36%", height: "6.78%" },
      { left: "6.26%", top: "17.38%", width: "1.22%", height: "65.24%" },
    ],
  },
  {
    id: "moon",
    name: "Moon",
    collection: "Celestial",
    priceLabel: "A$62",
    imageSrc: "/images/catalogue/moon.png",
    imageAlt: "Crescent moon stained-glass suncatcher with stars, hanging from a chain",
    fit: "contain",
    artwork: { left: "6.5%", top: "14.86%", width: "87%", height: "70.28%" },
    masks: [{ left: "10.48%", top: "19.41%", width: "21.89%", height: "7.05%" }],
  },
  {
    id: "evil-eye",
    name: "Evil Eye",
    collection: "Protection",
    priceLabel: "A$55",
    imageSrc: "/images/catalogue/evil-eye.png",
    imageAlt: "Round evil-eye stained-glass suncatcher hanging from a chain",
    fit: "contain",
    artwork: { left: "6.5%", top: "15.43%", width: "87%", height: "69.15%" },
    masks: [
      { left: "10.18%", top: "17.24%", width: "24.94%", height: "7.03%" },
      { left: "6.26%", top: "83.99%", width: "87.49%", height: "0.97%" },
    ],
  },
  {
    id: "medallion",
    name: "Medallion",
    collection: "Geometry",
    priceLabel: "A$85",
    imageSrc: "/images/catalogue/medallion.png",
    imageAlt: "Circular stained-glass medallion held in a hand outdoors",
    fit: "cover",
  },
];
