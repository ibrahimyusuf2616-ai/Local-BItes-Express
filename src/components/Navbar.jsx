function Navbar() {
    return (
        <nav>
            <div className="logo">
                <img src="/images/logo.png" alt="Local Bites Express Logo" />
            <h2>Local Bites Express</h2>
            </div>

            <div className="nav-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#menu">Menu</a>
                <a href="#contact">Contact</a>
            </div>
                <button
                className="order-btn"
                onClick={() => window.open('https://wa.me/2349163773774?text=Hi%2C%20I%20want%20to%20place%20an%20order', '_blank')}
            >
                Order Now
            </button>
            
        </nav>
    );
}
export default Navbar;