import { DELIVERY_INFO, OPENING_HOURS } from '../config';

const STEPS = [
    {
        title: 'Pick your items',
        text: 'Tap + on anything you want. Your total updates as you go.',
    },
    {
        title: 'Send your order on WhatsApp',
        text: 'Your order and total are sent to us in one message. Nothing to type.',
    },
    {
        title: 'Pay by transfer, we deliver',
        text: 'We confirm, send our account details, and your food is on its way.',
    },
];

function HowToOrder() {
    return (
        <section className="how-to-order" id="how-to-order" aria-labelledby="how-heading">
            <h2 id="how-heading">How to order</h2>

            <ol className="steps">
                {STEPS.map((step, index) => (
                    <li key={step.title} className="step">
                        <span className="step-number" aria-hidden="true">{index + 1}</span>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                    </li>
                ))}
            </ol>

            <ul className="order-info">
                <li><strong>Opening hours:</strong> {OPENING_HOURS}</li>
                <li><strong>Delivery:</strong> {DELIVERY_INFO}</li>
            </ul>
        </section>
    );
}

export default HowToOrder;