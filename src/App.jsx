import { useCallback, useMemo, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowToOrder from './components/HowToOrder';
import FoodSection from './components/FoodSection';
import Catering from './components/Catering';
import Footer from './components/Footer';
import CartBar from './components/CartBar';
import CartSheet from './components/CartSheet';
import menuItems from './data/menuItems';
import { MAX_QUANTITY } from './config';

const INITIAL_CHECKOUT = {
  fulfilment: 'delivery',
  name: '',
  phone: '',
  address: '',
  note: '',
};

function App() {
  const [cart, setCart] = useState({});
  const [checkout, setCheckout] = useState(INITIAL_CHECKOUT);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const increaseItem = useCallback((id) => {
    setCart((prev) => ({
      ...prev,
      [id]: Math.min((prev[id] ?? 0) + 1, MAX_QUANTITY),
    }));
  }, []);

  const decreaseItem = useCallback((id) => {
    setCart((prev) => {
      const current = prev[id] ?? 0;
      const next = { ...prev };
      if (current <= 1) {
        delete next[id];
      } else {
        next[id] = current - 1;
      }
      return next;
    });
  }, []);

  const updateCheckout = useCallback((field, value) => {
    setCheckout((prev) => ({ ...prev, [field]: value }));
  }, []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const cartLines = useMemo(
    () =>
      menuItems
        .filter((item) => cart[item.id])
        .map((item) => ({
          ...item,
          quantity: cart[item.id],
          lineTotal: item.price * cart[item.id],
        })),
    [cart]
  );

  const itemCount = cartLines.reduce((sum, line) => sum + line.quantity, 0);
  const total = cartLines.reduce((sum, line) => sum + line.lineTotal, 0);

  return (
    <div className={itemCount > 0 ? 'has-cart-bar' : undefined}>
      <Navbar />
      <Hero />
      <HowToOrder />
      <FoodSection cart={cart} onIncrease={increaseItem} onDecrease={decreaseItem} />
      <Catering />
      <Footer />

      <CartBar itemCount={itemCount} total={total} onOpen={openCart} />

      {isCartOpen && (
        <CartSheet
          lines={cartLines}
          total={total}
          checkout={checkout}
          onCheckoutChange={updateCheckout}
          onIncrease={increaseItem}
          onDecrease={decreaseItem}
          onClose={closeCart}
        />
      )}
    </div>
  );
}

export default App;