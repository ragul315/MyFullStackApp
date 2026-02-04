import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../App';
import { Button } from './ui/button';
import { LogOut, User } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="border-b-8 border-black bg-white">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/dashboard" className="text-3xl font-black">
          LOAN PORTAL
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/dashboard"
            className="font-mono uppercase text-sm hover:underline font-bold"
          >
            Dashboard
          </Link>
          <Link
            to="/loan-products"
            className="font-mono uppercase text-sm hover:underline font-bold"
          >
            Apply Loan
          </Link>
          <Link
            to="/kyc"
            className="font-mono uppercase text-sm hover:underline font-bold"
          >
            KYC
          </Link>
          <Link
            to="/profile"
            className="font-mono uppercase text-sm hover:underline font-bold"
          >
            Profile
          </Link>

          <div className="flex items-center gap-3 ml-4 pl-4 border-l-4 border-black">
            <div className="flex items-center gap-2">
              <User className="size-5" />
              <span className="font-mono text-sm font-bold">{user?.name}</span>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-4 border-black rounded-none h-10 font-black uppercase hover:bg-black hover:text-white"
            >
              <LogOut className="size-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
