import { BUSINESS_NAME, DELIVERY_INFO, EMAIL, LOCATION, OPENING_HOURS, PHONE_DISPLAY } from '../config';

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer id="contact">
            <div className="footer-container">
                <div className="footer-left">
                    <h2>{BUSINESS_NAME}</h2>
                    <p>Fresh small chops and finger foods in {LOCATION}, made to order and delivered to your door.</p>
                </div>
                <div className="footer-right">
                    <h2>Reach us</h2>
                    <p>📞 {PHONE_DISPLAY}</p>
                    <p>✉️ {EMAIL}</p>
                    <p>📍 {LOCATION}</p>
                    <p>🚚 {DELIVERY_INFO}</p>
                    <p>🕒 {OPENING_HOURS}</p>
                </div>
            </div>
            <div className="footer-line"></div>
            <p className="footer-copy">© {year} {BUSINESS_NAME}, {LOCATION}</p>
        </footer>
    );
}

export default Footer;