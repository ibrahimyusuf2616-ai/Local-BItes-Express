const whatsappOrder = (itemName, price) => {
  const message = `Hi! I'd like to order ${itemName} (${price})`;
  const url = `https://wa.me/2349163773774?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank');
};


function FoodSection() {
    return (
        <section classname="menu-section" id="menu">
            <h2>Our Menu</h2>

            <div className="food-container">

                <div className="food-image">

<img src="/images/samosa-mega-packs.jpg" alt="Samosa Mega Packs" />

                <div className="food-info">
                    <h3>50 Samosas</h3>
                    <p>Excellent taste in every single bite.</p>
                    <p>₦17,000</p>
                    <button onClick={() => whatsappOrder('50 Samosas', '₦17,000')}>
                            Order
                        </button>

                    </div>
                    </div>

                    <div className="food-image">
                    <img src="/images/mixbox-samosa.jpg" alt="mix box-samosa" />
                    
                    <div className="food-info">
                        <h3>Personal Mix Box</h3>
                        <p>Samosa, springroll, puff puff & more.</p>
                        <p>₦3,500</p>
                        <button onClick={() => whatsappOrder('Personal Mix Box', '₦3,500')}>
                            Order
                        </button>
                    </div>
                    </div>

                    <div className="food-image">
                    <img src="/images/meatpie-mini.jpg" alt="mini meat pies" />
                   
                    <div className="food-info">
                        <h3>Mini Meat Pies</h3>
                        <p>10 pieces. Crispy outside, meaty inside.</p>
                        <p>₦7,000</p>
                        <button onClick={() => whatsappOrder('Mini Meat Pies', '₦7,000')}>
                            Order
                        </button>

                    </div>
                    </div>

            </div>
</section>
    );
}
export default FoodSection;