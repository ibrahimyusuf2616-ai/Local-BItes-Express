import { MAX_QUANTITY } from '../config';

function QuantityControl({ itemName, quantity, onIncrease, onDecrease }) {
    return (
        <div className="qty-control" role="group" aria-label={`Quantity of ${itemName}`}>
            <button
                type="button"
                onClick={onDecrease}
                aria-label={quantity === 1 ? `Remove ${itemName}` : `Remove one ${itemName}`}
            >
                –
            </button>

            <span className="qty-value" aria-live="polite">
                {quantity}
            </span>

            <button
                type="button"
                onClick={onIncrease}
                disabled={quantity >= MAX_QUANTITY}
                aria-label={`Add one more ${itemName}`}
            >
                +
            </button>
        </div>
    );
}

export default QuantityControl;