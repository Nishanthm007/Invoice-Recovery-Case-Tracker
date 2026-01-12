import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-200 backdrop-blur-sm sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 sm:py-5">
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
            <div className="w-7 h-7 sm:w-8 sm:h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:shadow-blue-500/40 transition-all">
              <span className="text-white font-bold text-base sm:text-lg">P</span>
            </div>
            <span className="text-lg sm:text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors tracking-tight">PayAssured</span>
          </Link>
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <Link to="/cases" className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Cases
            </Link>
            <Link to="/cases/new" className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors font-medium hidden sm:inline">
              New Case
            </Link>
            <Link to="/clients/new" className="text-sm sm:text-base text-gray-600 hover:text-blue-600 transition-colors font-medium hidden md:inline">
              New Client
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
