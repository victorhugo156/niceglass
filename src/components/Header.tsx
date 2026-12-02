import HangingLeaf from "@/components/HangingLeaf";

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#top">
        Nice Glass
      </a>
      <nav className="nav" aria-label="Main">
        <a href="#top">Home</a>
        <a href="#about">About</a>
        {/* Cord hangs from here — between About and Pieces */}
        <span className="nav__leaf-anchor">
          <HangingLeaf />
        </span>
        <a href="#pieces">Pieces</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}
