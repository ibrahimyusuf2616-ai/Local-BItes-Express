import { LOCATION } from '../config';

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-content">
                <h1>Fresh small chops in {LOCATION}, ordered in 2 minutes</h1>

                <p>
                    Pick what you want, send your order on WhatsApp and we deliver to
                    your door. No long back-and-forth, no guessing the total.
                </p>

                <div className="hero-buttons">
                    <a href="#menu" className="hero-primary">Start your order</a>
                    <a href="#catering" className="hero-secondary">Ordering for an event?</a>
                </div>

                <h3>Local Taste • Freshly Made • Fast Delivery</h3>
            </div>
        </section>
    );
}

export default Hero;