import { Link, useNavigate } from '@tanstack/react-router';
import { Music2, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { useIsAdmin } from '../hooks/useIsAdmin';
import { Button } from './ui/button';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { isAdmin } = useIsAdmin();

  const isAuthenticated = !!identity;
  const disabled = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      navigate({ to: '/' });
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="bg-gradient-to-br from-stage-orange to-stage-red p-2 rounded-lg group-hover:scale-110 transition-transform">
              <Music2 className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-stage-orange to-stage-red bg-clip-text text-transparent">
              BandBooker
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-sm font-medium transition-colors hover:text-stage-orange"
            >
              Browse Bands
            </Link>
            {isAdmin && (
              <Link
                to="/admin/bookings"
                className="text-sm font-medium transition-colors hover:text-stage-orange"
              >
                Manage Bookings
              </Link>
            )}
            <Button
              onClick={handleAuth}
              disabled={disabled}
              variant={isAuthenticated ? 'outline' : 'default'}
              className={isAuthenticated ? '' : 'bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90'}
            >
              {loginStatus === 'logging-in' ? 'Logging in...' : isAuthenticated ? 'Logout' : 'Login'}
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-accent"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-border/40">
            <Link
              to="/"
              className="block px-3 py-2 text-sm font-medium rounded-lg hover:bg-accent"
              onClick={() => setMobileMenuOpen(false)}
            >
              Browse Bands
            </Link>
            {isAdmin && (
              <Link
                to="/admin/bookings"
                className="block px-3 py-2 text-sm font-medium rounded-lg hover:bg-accent"
                onClick={() => setMobileMenuOpen(false)}
              >
                Manage Bookings
              </Link>
            )}
            <Button
              onClick={() => {
                handleAuth();
                setMobileMenuOpen(false);
              }}
              disabled={disabled}
              variant={isAuthenticated ? 'outline' : 'default'}
              className={`w-full ${isAuthenticated ? '' : 'bg-gradient-to-r from-stage-orange to-stage-red hover:from-stage-orange/90 hover:to-stage-red/90'}`}
            >
              {loginStatus === 'logging-in' ? 'Logging in...' : isAuthenticated ? 'Logout' : 'Login'}
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}
