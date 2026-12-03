import { buildWhatsAppUrl } from '../utils/order';
import { LOCATION } from '../config';

const CATALOG_URL = buildWhatsAppUrl("Hi, I'd like to see your catering menu for an event");

function Catering() {
    return (
        <section className="catering-section" id="catering">
            <h2>Catering your next event?</h2>
            <p>
                Birthdays, weddings, office meetings and house warmings. Tell us your
                date and number of guests, and we'll send a package and price for {LOCATION} delivery.
            </p>
            <a
                className="catering-btn"
                href={CATALOG_URL}
                target="_blank"
                rel="noopener noreferrer"
            >
                Get a catering quote on WhatsApp
            </a>
        </section>
    );
}

export default Catering;