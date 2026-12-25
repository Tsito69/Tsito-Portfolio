"use client";
import Magnetic from "@/components/ui/Magnetic";

export default function Nav() {
  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    p?: string,
  ) => {
    if (!p) return;
    e.preventDefault();
    const story = document.getElementById("story");
    if (!story) return;
    const target =
      story.getBoundingClientRect().top +
      window.scrollY +
      parseFloat(p) * (story.offsetHeight - window.innerHeight);
    window.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <header className="nav">
      <a className="logo" href="#top" aria-label="tsito, accueil">
        ts
        <span className="i">
          ı<b></b>
        </span>
        to
      </a>
      <nav className="nav-links" aria-label="Navigation principale">
        <a href="#story" data-p=".62" onClick={(e) => handleNavClick(e, ".62")}>
          À propos
        </a>
        <a href="#skills">Compétences</a>
        <a href="#services">Services</a>
        <a href="#projects">Projets</a>
        <a href="#contact">Contact</a>
      </nav>
      <Magnetic
        as="a"
        className="btn-red"
        strength={0.24}
        cap={12}
      >
        ME CONTACTER
      </Magnetic>
    </header>
  );
}
