import { useState } from 'react';
import { BUSINESS_NAME } from '../config';
import { buildWhatsAppUrl } from '../utils/order';

const ORDER_NOW_URL = buildWhatsAppUrl('Hi, I want to place an order');

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    const closeMenu = () => setMenuOpen(false);

    return (
        <nav>
            <div className="logo">
                <img src="/images/logo.png" alt={`${BUSINESS_NAME} logo`} />
                <h2>{BUSINESS_NAME}</h2>
            </div>

            <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
                <a href="#home" onClick={closeMenu}>Home</a>
                <a href="#how-to-order" onClick={closeMenu}>How to order</a>
                <a href="#menu" onClick={closeMenu}>Menu</a>
                <a href="#contact" onClick={closeMenu}>Contact</a>
            </div>

            <div className="nav-actions">
                <a
                    href={ORDER_NOW_URL}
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