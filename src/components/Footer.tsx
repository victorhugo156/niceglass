import Link from "next/link";

type FooterProps = {
  etsyShopUrl: string;
};

export default function Footer({ etsyShopUrl }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <p className="site-footer__brand">Nice Glass</p>
        <div className="site-footer__links">
          <a href={etsyShopUrl} target="_blank" rel="noopener noreferrer">
            Etsy shop
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/#contact">Contact</Link>
        </div>
      </div>
      <p className="site-footer__copy">
        © 2026 Nice Glass — handmade stained glass
      </p>
    </footer>
  );
}
