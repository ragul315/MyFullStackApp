import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../App';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { LockKeyhole, Mail } from 'lucide-react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(email, password, 'customer')) {
      navigate('/dashboard');
    } else {
      setError('Invalid credentials. Use any email and password (min 6 chars)');
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-md border-8 border-black p-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-black mb-2">LOAN PORTAL</h1>
          <p className="text-xl font-mono uppercase tracking-wider">Customer Login</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label htmlFor="email" className="text-lg font-black uppercase mb-2 block">
              Email Address
            </Label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border-4 border-black rounded-none h-14 pl-12 text-lg font-mono"
                placeholder="user@example.com"
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="password" className="text-lg font-black uppercase mb-2 block">
              Password
            </Label>
            <div className="relative">
              <LockKeyhole className="absolute left-4 top-1/2 -translate-y-1/2 size-5" />
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-4 border-black rounded-none h-14 pl-12 text-lg font-mono"
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          {error && (
            <div className="border-4 border-black bg-red-100 p-4">
              <p className="font-mono text-sm">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            className="w-full h-14 text-xl font-black uppercase border-4 border-black rounded-none bg-black text-white hover:bg-white hover:text-black transition-all"
          >
            Login
          </Button>
        </form>

        <div className="mt-6 text-center space-y-3">
          <p className="font-mono">
            Don't have an account?{' '}
            <Link to="/signup" className="font-black underline">
              SIGN UP
            </Link>
          </p>
          <p className="font-mono">
            Are you a manager?{' '}
            <Link to="/manager-login" className="font-black underline">
              MANAGER LOGIN
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
