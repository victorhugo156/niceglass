import Link from "next/link";
import HangingLeaf from "@/components/HangingLeaf";

export default function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/">Nice Glass</Link>
      <nav className="nav" aria-label="Main">
        <Link href="/">Home</Link>
        <Link href="/#about">About</Link>
        {/* Cord hangs from here — between About and Pieces */}
        <span className="nav__leaf-anchor">
          <HangingLeaf />
        </span>
        <Link href="/pieces">Gallery</Link>
        <Link href="/#contact">Contact</Link>
      </nav>
    </header>
  );
}
