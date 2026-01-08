import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart, Leaf, Home, Info } from 'lucide-react';
import { selectCartItemCount } from '../redux/CartSlice';

function Navbar() {
  const location = useLocation();
  const cartItemCount = useSelector(selectCartItemCount);

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-green-600 p-2 rounded-lg group-hover:bg-green-700 transition-colors">
              <Leaf className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">Paradise Nursery</span>
          </Link>

          <div className="flex items-center space-x-1">
            <Link
              to="/"
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all ${
                isActive('/')
                  ? 'bg-green-600 text-white'
                  : 'text-gray-700 hover:bg-green-50'
              }`}
            >
              <Home className="w-5 h-5" />
              <span className="font-medium">Home</span>
            </Link>

            <Link
              to="/plants"
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all ${
                isActive('/plants')
                  ? 'bg-green-600 text-white'
                  : 'text-gray-700 hover:bg-green-50'
              }`}
            >
              <Leaf className="w-5 h-5" />
              <span className="font-medium">Plants</span>
            </Link>

            <Link
              to="/about"
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all ${
                isActive('/about')
                  ? 'bg-green-600 text-white'
                  : 'text-gray-700 hover:bg-green-50'
              }`}
            >
              <Info className="w-5 h-5" />
              <span className="font-medium">About</span>
            </Link>

            <Link
              to="/cart"
              className={`flex items-center space-x-1 px-4 py-2 rounded-lg transition-all relative ${
                isActive('/cart')
                  ? 'bg-green-600 text-white'
                  : 'text-gray-700 hover:bg-green-50'
              }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span className="font-medium">Cart</span>
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
