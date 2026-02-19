import { Outlet, Link, useLocation } from 'react-router';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from './theme-context';
import { Emblem } from './emblem';

export function Root() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navigation = [
    { name: 'DREAM', path: '/dream', description: 'Essays' },
    { name: 'BUILD', path: '/build', description: 'Case Studies' },
    { name: 'SHIP', path: '/ship', description: 'Ventures' },
    { name: 'LEAD', path: '/lead', description: 'Impact' },
    { name: 'LEARN', path: '/learn', description: 'Resources' },
    { name: 'EVOLVE', path: '/evolve', description: 'Journal' },
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-background/90 backdrop-blur-md'
            : 'bg-background'
        }`}
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div className="max-w-6xl mx-auto px-6 sm:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="transition-transform duration-300 group-hover:rotate-12">
                <Emblem size={32} />
              </div>
              <span
                className="text-foreground tracking-tight hidden sm:block"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '1.0625rem', fontWeight: 600 }}
              >
                Damilola Afolabi
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-0.5">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3.5 py-1.5 rounded-md text-[0.8125rem] tracking-[0.08em] transition-colors ${
                    isActive(item.path)
                      ? 'text-accent'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                  style={{ fontWeight: 500 }}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-2">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
                aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
              >
                {theme === 'light' ? (
                  <Moon className="w-[16px] h-[16px]" />
                ) : (
                  <Sun className="w-[16px] h-[16px]" />
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div
            className="lg:hidden bg-background"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <nav className="px-6 py-4 space-y-0.5 max-w-6xl mx-auto">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center justify-between px-3 py-3 rounded-lg transition-colors ${
                    isActive(item.path)
                      ? 'text-accent bg-secondary'
                      : 'text-muted-foreground hover:text-foreground hover:bg-secondary'
                  }`}
                >
                  <span className="text-sm" style={{ fontWeight: 500, letterSpacing: '0.06em' }}>
                    {item.name}
                  </span>
                  <span className="text-xs text-muted-foreground">{item.description}</span>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)' }} className="mt-32">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 py-16 md:py-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand */}
            <div className="sm:col-span-2 lg:col-span-4">
              <div className="flex items-center gap-3 mb-5">
                <Emblem size={36} />
                <span
                  className="text-foreground"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '1.125rem', fontWeight: 600 }}
                >
                  Damilola Afolabi
                </span>
              </div>
              <p className="text-muted-foreground text-sm max-w-sm" style={{ lineHeight: 1.75 }}>
                Senior Technical Lead building cloud-native and AI-native systems. Writing about infrastructure, startups, and the African tech ecosystem.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="section-label mb-4">Quick Links</h3>
              <ul className="space-y-2.5">
                <li>
                  <a href="/about" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Speaker Bio
                  </a>
                </li>
                <li>
                  <Link to="/roles" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Volunteer
                  </Link>
                </li>
              </ul>
            </div>

            {/* Quotes Pack */}
            <div className="lg:col-span-2">
              <h3 className="section-label mb-4">Quotes Pack</h3>
              <ul className="space-y-2.5">
                <li>
                  <a href="https://unbreak.tech" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Unbreak
                  </a>
                </li>
                <li>
                  <a href="https://log6.dev" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Log 6
                  </a>
                </li>
                <li>
                  <a href="https://black.so" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Black
                  </a>
                </li>
                <li>
                  <a href="https://motif-8.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Motif-8
                  </a>
                </li>
              </ul>
            </div>

            {/* Sections */}
            <div className="lg:col-span-2">
              <h3 className="section-label mb-4">Sections</h3>
              <ul className="space-y-2.5">
                {navigation.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect */}
            <div className="lg:col-span-2">
              <h3 className="section-label mb-4">Connect</h3>
              <ul className="space-y-2.5">
                <li>
                  <a href="https://twitter.com/damilola" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com/in/damilola" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://github.com/damilola" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    GitHub
                  </a>
                </li>
                <li>
                  <a href="https://calendly.com/damilola" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-14 pt-6 text-center text-xs text-muted-foreground"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <p>&copy; {new Date().getFullYear()} Damilola Afolabi</p>
          </div>
        </div>
      </footer>
    </div>
  );
}