import { useState } from 'react';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav>
            <div className="logo">
                <img src="/images/logo.png" alt="Local Bites Express Logo" />
                <h2>Local Bites Express</h2>
            </div>

            <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#about" onClick={closeMenu}>About</a>
                <a href="#menu" onClick={closeMenu}>Menu</a>
                <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>

            <div className="nav-actions">
                <a
                    href="https://wa.me/2349163773774?text=Hi%2C%20I%20want%20to%20place%20an%20order"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="order-btn"
                >
                    Order Now
                </a>

                <button
                    className="menu-toggle"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={menuOpen}
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </nav>
    );
}

export default Navbar;