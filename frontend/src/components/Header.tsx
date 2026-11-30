import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    `block py-2 text-sm transition-colors ${isActive
      ? 'font-semibold text-[#b57b35]'
      : 'text-[#656057] hover:text-[#292720]'
    }`;

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#e6ddcd] bg-[#f6f1e8]/95 backdrop-blur">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex h-[68px] items-center justify-between">
          <Link to="/" className="flex h-full w-[140px] items-center justify-center overflow-hidden" onClick={closeMenu}>
            <img src="/ponsri-logo.png" alt="Ponsri Enterprises" className="h-[94px] w-[141px] max-w-none -translate-y-[13px] object-contain" />
          </Link>

          <button
            className="rounded-md p-2 text-[#292720] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b57b35] md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>

          <nav className={`${isOpen ? 'block' : 'hidden'} absolute left-0 top-full z-50 w-full border-b border-[#e6ddcd] bg-[#f6f1e8] px-5 shadow-sm md:static md:block md:w-auto md:border-0 md:bg-transparent md:px-0 md:shadow-none`}>
            <ul className="flex flex-col gap-2 py-4 md:flex-row md:items-center md:gap-8 md:py-0">
              <li>
                <NavLink to="/" className={getNavClass} end onClick={closeMenu}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/models" className={getNavClass} onClick={closeMenu}>
                  Models
                </NavLink>
              </li>
              <li>
                <NavLink to="/compare" className={getNavClass} onClick={closeMenu}>
                  Compare
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={getNavClass} onClick={closeMenu}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
