import { formatNaira } from '../utils/currency';

function CartBar({ itemCount, total, onOpen }) {
    if (itemCount === 0) {
        return null;
    }

    const itemLabel = itemCount === 1 ? 'item' : 'items';

    return (
        <button type="button" className="cart-bar" onClick={onOpen} aria-haspopup="dialog">
            {itemCount} {itemLabel} · {formatNaira(total)} —{' '}
            <span className="cart-bar-action">View order</span>
        </button>
    );
}

export default CartBar;