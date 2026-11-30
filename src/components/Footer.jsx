import { BUSINESS_NAME, DELIVERY_INFO, LOCATION } from '../config';

function Footer() {
    return (
        <footer id="contact">
            <div className="footer-container">
                <div className="footer-left">
                    <h2>{BUSINESS_NAME}</h2>
                    <p>{LOCATION}'s Trusted Name in Finger Foods. Registered. Reliable. Always Fresh.</p>
                </div>
                <div className="footer-right">
                    <h2>Reach Us</h2>
                    <p>📞 09163773774</p>
                    <p>✉️ localbiteexpress@gmail.com</p>
                    <p>📍 {LOCATION}</p>
                    <p>🚚 {DELIVERY_INFO}</p>
                    <p>🕒 8am — 5pm Daily</p>
                </div>
            </div>
            <div className="footer-line"></div>
            <p className="footer-copy">© 2026 {BUSINESS_NAME} {LOCATION} · Fully Incorporated Business</p>
        </footer>
    );
}

export default Footer;