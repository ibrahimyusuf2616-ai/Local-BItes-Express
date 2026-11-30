import { useEffect, useRef, useState } from 'react';
import { DELIVERY_INFO } from '../config';
import { formatNaira } from '../utils/currency';
import { buildOrderMessage, buildWhatsAppUrl, validateCheckout } from '../utils/order';
import QuantityControl from './QuantityControl';

const FULFILMENT_OPTIONS = [
    { value: 'delivery', label: 'Delivery' },
    { value: 'pickup', label: 'Pickup' },
];

function FormField({ id, label, optional, error, children }) {
    return (
        <div className={error ? 'form-field has-error' : 'form-field'}>
            <label htmlFor={id}>
                {label}
                {optional && <span className="optional-label"> (optional)</span>}
            </label>
            {children}
            {error && (
                <p className="field-error" id={`${id}-error`}>
                    {error}
                </p>
            )}
        </div>
    );
}

function CartSheet({ lines, total, checkout, onCheckoutChange, onIncrease, onDecrease, onClose }) {
    const [submitted, setSubmitted] = useState(false);
    const closeButtonRef = useRef(null);

    const errors = submitted ? validateCheckout(checkout) : {};
    const isDelivery = checkout.fulfilment === 'delivery';

    useEffect(() => {
        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = 'hidden';
        closeButtonRef.current?.focus();

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener('keydown', handleKeyDown);
            previouslyFocused?.focus?.();
        };
    }, [onClose]);

    const fieldProps = (field) => ({
        id: `checkout-${field}`,
        value: checkout[field],
        onChange: (event) => onCheckoutChange(field, event.target.value),
        'aria-invalid': errors[field] ? true : undefined,
        'aria-describedby': errors[field] ? `checkout-${field}-error` : undefined,
    });

    const handleSubmit = (event) => {
        event.preventDefault();

        if (lines.length === 0) {
            return;
        }

        const validationErrors = validateCheckout(checkout);
        const firstInvalidField = Object.keys(validationErrors)[0];

        if (firstInvalidField) {
            setSubmitted(true);
            document.getElementById(`checkout-${firstInvalidField}`)?.focus();
            return;
        }

        const message = buildOrderMessage(lines, total, checkout);
        window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    };

    return (
        <div className="cart-backdrop" onClick={onClose}>
            <div
                className="cart-sheet"
                role="dialog"
                aria-modal="true"
                aria-labelledby="cart-title"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="cart-header">
                    <h2 id="cart-title">Your order</h2>
                    <button
                        ref={closeButtonRef}
                        type="button"
                        className="cart-close"
                        onClick={onClose}
                        aria-label="Close order"
                    >
                        ×
                    </button>
                </div>

                {lines.length === 0 ? (
                    <p className="cart-empty">Your order is empty. Add something from the menu.</p>
                ) : (
                    <form onSubmit={handleSubmit} noValidate>
                        <ul className="cart-lines">
                            {lines.map((line) => (
                                <li className="cart-line" key={line.id}>
                                    <div className="cart-line-info">
                                        <p className="cart-line-name">{line.name}</p>
                                        <p className="cart-line-unit">{formatNaira(line.price)} each</p>
                                    </div>
                                    <QuantityControl
                                        itemName={line.name}
                                        quantity={line.quantity}
                                        onIncrease={() => onIncrease(line.id)}
                                        onDecrease={() => onDecrease(line.id)}
                                    />
                                    <p className="cart-line-total">{formatNaira(line.lineTotal)}</p>
                                </li>
                            ))}
                        </ul>

                        <p className="cart-total">
                            <span>Total</span>
                            <span>{formatNaira(total)}</span>
                        </p>
                        <p className="cart-delivery-info">{DELIVERY_INFO}</p>

                        <fieldset className="fulfilment">
                            <legend>How do you want to get your order?</legend>
                            <div className="fulfilment-options">
                                {FULFILMENT_OPTIONS.map((option) => (
                                    <label
                                        key={option.value}
                                        className={
                                            checkout.fulfilment === option.value
                                                ? 'fulfilment-option selected'
                                                : 'fulfilment-option'
                                        }
                                    >
                                        <input
                                            type="radio"
                                            name="fulfilment"
                                            value={option.value}
                                            checked={checkout.fulfilment === option.value}
                                            onChange={() => onCheckoutChange('fulfilment', option.value)}
                                        />
                                        {option.label}
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        {isDelivery && (
                            <>
                                <FormField id="checkout-name" label="Name" error={errors.name}>
                                    <input
                                        type="text"
                                        autoComplete="name"
                                        maxLength={80}
                                        aria-required="true"
                                        {...fieldProps('name')}
                                    />
                                </FormField>

                                <FormField id="checkout-phone" label="Phone number" error={errors.phone}>
                                    <input
                                        type="tel"
                                        inputMode="tel"
                                        autoComplete="tel"
                                        maxLength={20}
                                        placeholder="08012345678"
                                        aria-required="true"
                                        {...fieldProps('phone')}
                                    />
                                </FormField>

                                <FormField id="checkout-address" label="Delivery address" error={errors.address}>
                                    <textarea
                                        rows={3}
                                        autoComplete="street-address"
                                        maxLength={300}
                                        placeholder="House number, street, area"
                                        aria-required="true"
                                        {...fieldProps('address')}
                                    />
                                </FormField>
                            </>
                        )}

                        <FormField id="checkout-note" label="Note" optional>
                            <textarea
                                rows={2}
                                maxLength={300}
                                placeholder="e.g. extra pepper"
                                {...fieldProps('note')}
                            />
                        </FormField>

                        {submitted && Object.keys(errors).length > 0 && (
                            <p className="form-summary-error" role="alert">
                                Please fill in the fields marked above.
                            </p>
                        )}

                        <button type="submit" className="send-order-btn">
                            Send order on WhatsApp
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default CartSheet;