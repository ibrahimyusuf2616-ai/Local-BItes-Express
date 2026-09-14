function Catering() {
    return (
        <section className="catering-section">
            <h2>Catering Your Next Big Event?</h2>
            <p>Birthdays, weddings, office meetings, house warmings — we plug Ikoyi with the freshest chops in town.</p>
            <button
                className="catering-btn"
                onClick={() => window.open('https://wa.me/2349163773774?text=Hi%2C%20I%27d%20like%20to%20see%20your%20full%20catering%20catalog', '_blank')}
            >
                View Full Catalog On Whatsapp
            </button>
        </section>
    );
}

export default Catering;