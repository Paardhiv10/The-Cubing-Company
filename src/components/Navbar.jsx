import { useEffect, useState } from 'react';
import { Menu, Moon, Sun } from 'lucide-react';

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  // Close the mobile menu when clicking outside of it.
  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (!e.target.closest('.mobile-menu') && !e.target.closest('#menuToggle')) {
        setOpen(false);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [open]);

  return (
    <>
      <nav className="navbar">
        <div className="container nav-inner">
          <a className="navbar-brand" href="#home" aria-label="The Cubing Company Home">
            <img src="/images/tcc_logo.png" alt="The Cubing Company" />
          </a>

          <ul className="nav-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#tools">Tools</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>

          <div className="nav-actions">
            <button className="theme-toggle" id="themeToggle" aria-label="Toggle dark mode" onClick={onToggleTheme}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <a href="#tools" className="btn btn-primary btn-sm nav-cta">Explore tools</a>
            <button
              className="menu-toggle"
              id="menuToggle"
              aria-label="Toggle navigation"
              aria-expanded={open}
              onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      <div className={`mobile-menu${open ? ' active' : ''}`}>
        <nav className="mobile-nav">
          <a href="#home" onClick={() => setOpen(false)}>Home</a>
          <a href="#tools" onClick={() => setOpen(false)}>Tools</a>
          <a href="#about" onClick={() => setOpen(false)}>About</a>
          <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        </nav>
      </div>
    </>
  );
}
