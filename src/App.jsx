import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Routes, Route, NavLink, Link, useLocation } from 'react-router-dom';
import { FaBars, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ResumePage from './pages/ResumePage';
import ContactPage from './pages/ContactPage';
import Footer from './components/Footer';

const navItems = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Resume', path: '/resume' },
  { label: 'Contact', path: '/contact' }
];

function App() {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-[#171717]">
        <header
          className={`sticky top-0 z-50 border-b border-[#E7E5E4] transition-all duration-200 ${
            scrolled ? 'bg-[#FAF9F6]/90 py-2.5 backdrop-blur-md' : 'bg-[#FAF9F6] py-3.5'
          }`}
        >
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Go to home page"
              className="group flex cursor-pointer items-center gap-3 rounded-lg px-1.5 py-1 transition-colors hover:bg-[#F3F4F6] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A3D]"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#171717] font-mono text-xs font-medium tracking-wider text-[#FAF9F6] transition-colors group-hover:bg-[#C66A3D]">
                SP
              </span>
              <div className="leading-tight">
                <p className="text-sm font-bold tracking-tight text-[#09090B] transition-colors group-hover:text-[#C66A3D]">
                  Shiva Pradeep
                </p>
                <p className="text-xs font-medium text-[#4B5563]">Full Stack Developer</p>
              </div>
            </Link>

            <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) =>
                    `relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A3D] ${
                      isActive
                        ? 'text-[#09090B]'
                        : 'text-[#374151] hover:bg-[#F3F0EA] hover:text-[#09090B]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-indicator"
                          className="absolute inset-x-3.5 -bottom-0.5 h-0.5 rounded-full bg-[#C66A3D]"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="hidden items-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FFFFFF] px-3.5 py-2 text-xs font-medium text-[#171717] transition hover:border-[#171717] sm:inline-flex"
              >
                Resume <FaExternalLinkAlt className="text-[10px] text-[#737373]" />
              </a>
              <Link
                to="/contact"
                className="hidden rounded-lg bg-[#171717] px-4 py-2 text-xs font-medium text-[#FAF9F6] transition hover:bg-[#C66A3D] sm:inline-flex"
              >
                Get in touch
              </Link>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E5E4] bg-[#FFFFFF] text-[#171717] transition hover:border-[#171717] md:hidden"
              >
                {mobileMenuOpen ? <FaTimes className="text-sm" /> : <FaBars className="text-sm" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-navigation"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-[#E7E5E4] bg-[#FAF9F6] md:hidden"
              >
                <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
                  {navItems.map((item) => (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/'}
                      className={({ isActive }) =>
                        `rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#FFFFFF] text-[#171717] ring-1 ring-[#E7E5E4]'
                            : 'text-[#737373] hover:bg-[#FFFFFF] hover:text-[#171717]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                  <div className="mt-2 flex items-center gap-2 border-t border-[#E7E5E4] pt-3">
                    <a
                      href="/resume.pdf"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-[#E7E5E4] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#171717]"
                    >
                      Resume <FaExternalLinkAlt className="text-[10px] text-[#737373]" />
                    </a>
                    <Link
                      to="/contact"
                      className="inline-flex flex-1 items-center justify-center rounded-lg bg-[#171717] px-3.5 py-2.5 text-xs font-medium text-[#FAF9F6]"
                    >
                      Get in touch
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/contact" element={<ContactPage />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
