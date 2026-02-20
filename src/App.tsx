import { useEffect, useState } from 'react';
import { getCurrentPath, setupRouter } from './utils/router';
import { setupScrollAnimations } from './utils/animations';
import Header from './components/Header';
import Footer from './components/Footer';
import FloatingCTA from './components/FloatingCTA';
import Home from './pages/Home';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Quote from './pages/Quote';
import Order from './pages/Order';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';
import Policies from './pages/Policies';
import Pay from './pages/Pay';
import ThankYouPayment from './pages/ThankYouPayment';

function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath());

  useEffect(() => {
    const cleanup = setupRouter(() => {
      setCurrentPath(getCurrentPath());
      setupScrollAnimations();
    });

    setupScrollAnimations();

    return cleanup;
  }, []);

  useEffect(() => {
    setupScrollAnimations();
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <Home />;
      case '/services':
        return <Services />;
      case '/portfolio':
        return <Portfolio />;
      case '/quote':
        return <Quote />;
      case '/order':
        return <Order />;
      case '/about':
        return <About />;
      case '/contact':
        return <Contact />;
      case '/faq':
        return <FAQ />;
      case '/policies':
        return <Policies />;
      case '/pay':
        return <Pay />;
      case '/thank-you-payment':
        return <ThankYouPayment />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>{renderPage()}</main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}

export default App;
