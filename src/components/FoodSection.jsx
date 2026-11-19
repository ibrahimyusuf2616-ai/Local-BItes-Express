const menuItems = [
    {
        id: 1,
        name: '50 Samosas',
        description: 'Excellent taste in every single bite.',
        price: '₦17,000',
        image: '/images/samosa-mega-packs.jpg',
        alt: 'A plate piled high with golden samosas',
    },
    {
        id: 2,
        name: 'Personal Mix Box',
        description: 'Samosa, springroll, puff puff & more.',
        price: '₦3,500',
        image: '/images/mixbox-samosa.jpg',
        alt: 'A box of mixed small chops with samosa, springroll and puff puff',
    },
    {
        id: 3,
        name: 'Mini Meat Pies',
        description: '10 pieces. Crispy outside, meaty inside.',
        price: '₦7,000',
        image: '/images/meatpie-mini.jpg',
        alt: 'A stack of mini meat pies on a white plate',
    },
];

const whatsappOrder = (itemName, price) => {
    const message = `Hi! I'd like to order ${itemName} (${price})`;
    const url = `https://wa.me/2349163773774?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
};

function FoodSection() {
    return (
        <section className="menu-section" id="menu">
            <h2>Our Menu</h2>

            <div className="food-container">
                {menuItems.map((item) => (
                    <div className="food-image" key={item.id}>
                        <img src={item.image} alt={item.alt} loading="lazy" />

                        <div className="food-info">
                            <h3>{item.name}</h3>
                            <p>{item.description}</p>
                            <p className="price">{item.price}</p>
                            <button onClick={() => whatsappOrder(item.name, item.price)}>
                                Order
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default FoodSection;