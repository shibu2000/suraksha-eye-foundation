import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Eye, Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks = [
    { title: 'Home', path: '/' },
    { title: 'About', path: '/about' },
    { title: 'Services', path: '/services' },
    // { title: 'Eye Camps', path: '/eye-camps' },
    { title: 'Gallery', path: '/gallery' },
    { title: 'Testimonials', path: '/testimonials' },
    { title: 'FAQ', path: '/faq' },
    { title: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-sm shadow-md py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center">
            {/* <Eye className={`h-8 w-8 ${isScrolled ? 'text-cyan-600' : 'text-white'}`} /> */}
            {/* <img src="/assets/images/sef.png" alt="logo" className='h-8 w-8' /> */}
            <img src="/sef-logo.jpg" alt="logo" className='h-14 w-14 rounded-full object-cover' />
            <div className="ml-2">
              <h1 className={`font-bold text-xl ${isScrolled ? 'text-cyan-700' : 'text-white'}`}>Suraksha</h1>
              <p className={`text-xs ${isScrolled ? 'text-cyan-600' : 'text-cyan-100'}`}>Eye Foundation</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium transition hover:text-cyan-400 ${
                  location.pathname === link.path
                    ? isScrolled ? 'text-cyan-600' : 'text-cyan-200'
                    : isScrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {link.title}
              </Link>
            ))}
            <Link
              to="/donate"
              className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
            >
              Donate Now
            </Link>
          </nav>

          <button
            className={`md:hidden ${isScrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          isMenuOpen ? 'max-h-screen bg-white/95 backdrop-blur-sm shadow-lg' : 'max-h-0'
        }`}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition block py-2 ${
                location.pathname === link.path
                  ? 'text-cyan-600'
                  : 'text-gray-700'
              }`}
            >
              {link.title}
            </Link>
          ))}
          <Link
            to="/donate"
            className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors inline-block w-full text-center mt-2"
          >
            Donate Now
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;