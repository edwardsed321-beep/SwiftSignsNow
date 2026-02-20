import { useState, useEffect } from 'react';
import { MessageSquare, X } from 'lucide-react';
import { navigate } from '../utils/router';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      onClick={() => navigate('/quote')}
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-red-600 to-orange-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-all group"
      aria-label="Get a quote"
    >
      <MessageSquare className="w-6 h-6" />
      <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-4 py-2 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        Get a Quote
      </span>
    </button>
  );
}
