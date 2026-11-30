import { buildWhatsAppUrl } from '../utils/order';
import { LOCATION } from '../config';

const CATALOG_URL = buildWhatsAppUrl("Hi, I'd like to see your full catering catalog");

function Catering() {
    return (
        <section className="catering-section">
            <h2>Catering Your Next Big Event?</h2>
            <p>Birthdays, weddings, office meetings, house warmings — we plug {LOCATION} with the freshest chops in town.</p>
            <button
                className="catering-btn"
                onClick={() => window.open(CATALOG_URL, '_blank', 'noopener,noreferrer')}
            >
                View Full Catalog On Whatsapp
            </button>
        </section>
    );
}

export default Catering;