import menuItems from '../data/menuItems';
import { formatNaira } from '../utils/currency';
import QuantityControl from './QuantityControl';

function FoodSection({ cart, onIncrease, onDecrease }) {
    return (
        <section className="menu-section" id="menu">
            <h2>Our Menu</h2>

            <div className="food-container">
                {menuItems.map((item) => {
                    const quantity = cart[item.id] ?? 0;

                    return (
                        <div className="food-image" key={item.id}>
                            <img src={item.image} alt={item.alt} loading="lazy" />

                            <div className="food-info">
                                <h3>{item.name}</h3>
                                <p>{item.description}</p>
                                <p className="price">{formatNaira(item.price)}</p>

                                {quantity === 0 ? (
                                    <button
                                        type="button"
                                        onClick={() => onIncrease(item.id)}
                                        aria-label={`Add ${item.name} to your order`}
                                    >
                                        Add
                                    </button>
                                ) : (
                                    <QuantityControl
                                        itemName={item.name}
                                        quantity={quantity}
                                        onIncrease={() => onIncrease(item.id)}
                                        onDecrease={() => onDecrease(item.id)}
                                    />
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default FoodSection;