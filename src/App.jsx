import './App.css';
import  Navbar  from './components/Navbar';
import Hero from './components/Hero';
import FoodSection from './components/FoodSection';
import Catering from './components/Catering';
import Footer from './components/Footer';

function App() {
  return( 
    <div>
      <Navbar />
      <Hero />
      <FoodSection />
      <Catering /> 
      <Footer />
    </div>
  );
}

export default App;