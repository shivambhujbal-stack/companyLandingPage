import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

function Navbar() {
  const [email, setEmail] = useState('');
  const location = useLocation();
  const navigate = useNavigate();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/subscribe`, { email });
      alert('Subscribed successfully!');
      setEmail('');
    } catch (err) {
      console.error(err);
      alert('Subscription failed');
    }
  };

  const scrollToSection = (id) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center py-4 gap-4">
          {/* Left Side: Links */}
          <div className="flex items-center space-x-6 w-full md:w-auto justify-center md:justify-start overflow-x-auto">
            <Link to="/" className="text-white hover:text-blue-100 font-medium transition-colors whitespace-nowrap">Home</Link>
            <button onClick={() => scrollToSection('projects')} className="text-white hover:text-blue-100 font-medium transition-colors whitespace-nowrap bg-transparent border-none cursor-pointer">Projects</button>
            <button onClick={() => scrollToSection('clients')} className="text-white hover:text-blue-100 font-medium transition-colors whitespace-nowrap bg-transparent border-none cursor-pointer">Testimonials</button>
            <button onClick={() => scrollToSection('contact')} className="text-white hover:text-blue-100 font-medium transition-colors whitespace-nowrap bg-transparent border-none cursor-pointer">Contact</button>
            <Link to="/admin" className="text-white hover:text-blue-100 font-medium transition-colors whitespace-nowrap">Admin</Link>
          </div>

          {/* Right Side: Subscribe */}
          <div className="flex items-center space-x-4 w-full md:w-auto justify-center md:justify-end">
            <span className="font-medium whitespace-nowrap hidden lg:block">Subscribe Us</span>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
              <input
                type="email"
                placeholder="Enter Email Address"
                className="px-4 py-2 rounded-l-md text-slate-900 focus:outline-none w-full md:w-64"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <button
                type="submit"
                className="bg-white text-blue-600 px-6 py-2 rounded-r-md font-medium hover:bg-blue-50 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
