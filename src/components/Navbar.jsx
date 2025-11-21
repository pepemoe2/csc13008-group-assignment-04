import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  
  return (
    <nav className="sticky top-0 z-50 bg-white/10 backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-lg sm:text-xl md:text-2xl font-bold text-white">Todo App</span>
          </div>
          <div className="flex items-center space-x-2 sm:space-x-4">
            <Link 
              to="/" 
              className={`text-white text-xs sm:text-sm md:text-base font-semibold hover:text-yellow-300 transition-colors px-2 sm:px-4 py-2 rounded-lg hover:bg-white/20 ${
                location.pathname === '/' ? 'bg-white/20' : ''
              }`}
            >
              Trang chủ
            </Link>
            <Link 
              to="/todo" 
              className={`text-white text-xs sm:text-sm md:text-base font-semibold hover:text-yellow-300 transition-colors px-2 sm:px-4 py-2 rounded-lg hover:bg-white/20 ${
                location.pathname === '/todo' ? 'bg-white/20' : ''
              }`}
            >
              Todo List
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
