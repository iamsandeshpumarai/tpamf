import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const NAV_DATA = [
  { label: 'Home', href: '/' },
  {
    label: 'About TPA',
    submenu: [
      { label: 'Introduction', href: '/tankaprasadacharya' },
      { label: 'Timeline', href: '/tankaprasadacharya/time-line' },
      { label: 'Prime ministership', href: '/tankaprasadacharya/primeminister-period' },
      { label: 'Achievements', href: '/tankaprasadacharya/important-works' },
    ],
  },
  {
    label: 'About Us',
    submenu: [
      { label: 'Introduction', href: '/organization' },
      { label: 'Goal', href: '/organization/goals' },
      { label: 'Board', href: '/organization/all-teams' },
      { label: 'Management', href: '/organization/management' },
    ],
  },
  {
    label: 'Publication',
    submenu: [
      { label: 'Research Books', href: '/category' },
      { label: 'TPA Related Books', href: '/category/TPA-Related' },
      { label: 'Other Books', href: '/category/History-and-other' },
    ],
  },
  {
    label: 'Activities',
    submenu: [
      { label: 'Regular Program', href: '/activity' },
      { label: 'Current Social Issue', href: '/activity/contemporary-discussions' },
    ],
  },
  {
    label: 'Notice / Press Release',
    submenu: [
      { label: 'Press Release', href: '/notification' },
      { label: 'Notice', href: '/notification/notice' },
    ],
  },
  {
    label: 'Gallery',
    submenu: [
      { label: 'Photo Collection', href: '/gallery' },
      { label: 'Video Collection', href: '/gallery/videos' },
    ],
  },
];

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [openMobileSubmenu, setOpenMobileSubmenu] = useState(null);

  const closeMobileMenu = () => {
    setIsOpen(false);
    setOpenMobileSubmenu(null);
  };

  const toggleMobileSubmenu = (idx) => {
    setOpenMobileSubmenu((prev) => (prev === idx ? null : idx));
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-[100] font-['Poppins',_sans-serif]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 1. Mobile Toggle (Hamburger) */}
          <div className="flex lg:hidden items-center">
            <button
              type="button"
              aria-label="Toggle navigation"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              onClick={() => {
                if (isOpen) {
                  closeMobileMenu();
                } else {
                  setIsOpen(true);
                }
              }}
              className="text-[#193283] p-2"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" strokeWidth="2" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" />
                )}
              </svg>
            </button>
          </div>

          {/* 2. Desktop Navigation */}
          <div className="hidden lg:flex flex-grow justify-center h-full">
            <ul className="flex space-x-8 text-[#212529] h-full">
              {NAV_DATA.map((item, idx) => (
                <li key={item.label} className="relative group h-full flex items-center">
                  <div className="flex items-center px-1 cursor-pointer text-[#193283] transition-colors duration-300 font-bold text-[14px]">
                    {item.submenu ? (
                      <span className="flex items-center">
                        {item.label}
                        <svg
                          className="w-4 h-4 ml-1 transition-transform group-hover:rotate-180"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M19 9l-7 7-7-7" strokeWidth="2" />
                        </svg>
                      </span>
                    ) : (
                      <Link to={item.href}>{item.label}</Link>
                    )}
                  </div>

                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#193283] transition-all duration-300 group-hover:w-full" />

                  {item.submenu && (
                    <ul className="absolute top-full left-1/2 -translate-x-1/2 w-56 bg-white border-t-2 border-[#193283] shadow-xl py-2 opacity-0 invisible translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0">
                      {item.submenu.map((sub) => (
                        <li key={sub.href}>
                          <Link
                            to={sub.href}
                            className="flex items-center px-4 py-3 text-sm text-gray-500 hover:text-black hover:bg-gray-50 transition-all duration-200 group/item"
                          >
                            <span className="opacity-0 w-0 group-hover/item:opacity-100 group-hover/item:w-4 transition-all duration-200 font-bold">
                              -
                            </span>
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Right Side: Contact Button */}
          <div className="flex-shrink-0">
            <Link
              onClick={closeMobileMenu}
              to="/contact"
              className="text-black border border-black hover:text-white px-6 py-2.5 font-bold hover:bg-black transition-all duration-500 shadow-md active:scale-95 inline-block"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>

      {/* 4. Mobile Menu Drawer */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden bg-white border-t max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <div className="px-6 py-2">
            {NAV_DATA.map((item, idx) => (
              <div key={item.label} className="border-b border-gray-100">
                {item.submenu ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={openMobileSubmenu === idx}
                      onClick={() => toggleMobileSubmenu(idx)}
                      className="flex w-full items-center justify-between py-3 text-left text-lg font-bold text-[#193283]"
                    >
                      {item.label}
                      <span aria-hidden="true">{openMobileSubmenu === idx ? '−' : '+'}</span>
                    </button>
                    {openMobileSubmenu === idx && (
                      <ul className="pl-4 pb-2">
                        {item.submenu.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              to={sub.href}
                              onClick={closeMobileMenu}
                              className="block py-2.5 text-sm font-medium text-gray-700"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <Link
                    to={item.href}
                    onClick={closeMobileMenu}
                    className="block py-3 text-lg font-bold text-[#193283]"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Menu;