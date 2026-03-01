import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../store';
import { logout } from '../store/userSlice';

const Header: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { currentUser } = useSelector((state: RootState) => state.user);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/login');
  };

  return (
    
    <header className="bg-slate-900 shadow-lg"> 
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-white text-2xl font-extrabold tracking-tight">
          Guitar Shop
        </Link>
        <nav>
          
          <ul className="flex items-center space-x-6 text-gray-300">
            <li>
              <Link to="/" className="hover:text-white transition-colors duration-200">
                Home
              </Link>
            </li>
            <li>
              <Link to="/guitars" className="hover:text-white transition-colors duration-200">
                Guitars
              </Link>
            </li>
            {currentUser && (
              <li>
                <Link to="/guitars/new" className="hover:text-white transition-colors duration-200">
                  Add Guitar
                </Link>
              </li>
            )}
              {currentUser && (
                <li>
                  <Link to="/users" className="hover:text-white transition-colors duration-200">
                    Users
                  </Link>
                </li>
              )}
            <li>
              <Link to="/about" className="hover:text-white transition-colors duration-200">
                About
              </Link>
            </li>
            <li>
              {currentUser ? (
                <button 
                  onClick={handleLogout}
                  className="hover:text-white transition-colors duration-200 flex items-center space-x-2"
                >
                  <span>{currentUser.username}</span>
                  <span className="text-gray-400">(Logout)</span>
                </button>
              ) : (
                <Link to="/login" className="px-4 py-2 bg-indigo-600 rounded-md hover:bg-indigo-500 transition-colors duration-200 text-white">
                  Login
                </Link>
              )}
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
