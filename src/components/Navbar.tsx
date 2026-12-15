import { useEffect, useRef, useState } from "react";

function Navbar() {
  const [showNavbar, setShowNavbar] = useState(true);
  const [connectOpen, setConnectOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastScrollY = useRef(0);
  const connectRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);

  const closeMenus = () => {
    setMenuOpen(false);
    setConnectOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Always show navbar near the top of the page
      if (currentScrollY < 50) {
        setShowNavbar(true);
      }

      // Hide navbar while scrolling down
      else if (currentScrollY > lastScrollY.current) {
        setShowNavbar(false);
        setConnectOpen(false);
        setMenuOpen(false);
      }

      // Show navbar again while scrolling up
      else {
        setShowNavbar(true);
      }

      // Save current scroll position for next scroll event
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        connectRef.current &&
        !connectRef.current.contains(event.target as Node)
      ) {
        setConnectOpen(false);
      }

      // Close the mobile menu when tapping outside the navbar
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setConnectOpen(false);
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <nav
      ref={navRef}
      className={`navbar ${showNavbar ? "navbar-visible" : "navbar-hidden"}`}
    >
      {/* Logo */}
      <div className="logo">CLFF_</div>

      {/* Mobile Menu Toggle (only visible on small screens) */}
      <button
        type="button"
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-expanded={menuOpen}
        aria-controls="nav-links"
      >
        {menuOpen ? "[CLOSE]" : "[MENU]"}
      </button>

      {/* Navigation Links */}
      <div id="nav-links" className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
        <a href="#about" onClick={closeMenus}>ABOUT</a>
        <a href="#projects" onClick={closeMenus}>PROJECTS</a>
        <a href="#skills" onClick={closeMenus}>SKILLS</a>
        <a href="#contact" onClick={closeMenus}>CONTACT</a>
        <a
          href="/Christian_Franco_Resume.pdf"
          target="_blank"
          rel="noreferrer"
          onClick={closeMenus}
        >
          RESUME
        </a>

        {/* Connect Dropdown */}
        <div className="connect-menu" ref={connectRef}>
          <button
            type="button"
            className="connect-button"
            onClick={() => setConnectOpen(!connectOpen)}
            aria-expanded={connectOpen}
            aria-haspopup="true"
          >
            CONNECT
          </button>

          {connectOpen && (
            <div className="connect-dropdown">
              <a href="mailto:chrislff02@gmail.com">&gt; EMAIL</a>

              <a
                href="https://github.com/chrislff02"
                target="_blank"
                rel="noreferrer"
              >
                &gt; GITHUB
              </a>

              <a
                href="https://www.linkedin.com/in/christian-leonard-franco-fernandez-a68684348"
                target="_blank"
                rel="noreferrer"
              >
                &gt; LINKEDIN
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
