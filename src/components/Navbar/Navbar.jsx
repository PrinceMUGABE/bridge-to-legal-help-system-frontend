/* eslint-disable react/prop-types */
/* eslint-disable no-unused-vars */
// Navbar.jsx
import React, { useState, useEffect } from "react";
import { HiMenuAlt3, HiMenuAlt1 } from "react-icons/hi";
import { FaGlobe, FaUser, FaBalanceScale, FaFileAlt, FaComments, FaSearch, FaChevronDown } from "react-icons/fa";
import ResponsiveMenu from "./ResponsiveMenu";
import Logo from "../../assets/pictures/logo1.jpeg";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const MenuLinks = [
  { id: 1, name: "home", link: "/#home", icon: "home" },
  { id: 2, name: "findLawyer", link: "/#find-lawyer", icon: "search" },
  { id: 3, name: "legalServices", link: "/#services", icon: "services" },
  { id: 4, name: "caseTracking", link: "/#case-tracking", icon: "tracking" },
  // Library dropdown will be handled separately
];

// Language options
export const Languages = [
  { id: 1, name: "English", code: "en" },
  { id: 2, name: "Kinyarwanda", code: "rw" },
  { id: 3, name: "French", code: "fr" },
];

export const library = [
  { id: 1, name: "Legal Articles", code: "legal", link: "/legal-articles", icon: FaFileAlt },
  { id: 2, name: "FAQ", code: "faq", link: "/faq", icon: FaComments },
  { id: 3, name: "Template", code: "template", link: "/templates", icon: FaBalanceScale },
]

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showLibraryDropdown, setShowLibraryDropdown] = useState(false);
  const navigate = useNavigate();
  
  const { t, i18n } = useTranslation();
  const [currentLanguage, setCurrentLanguage] = useState(() => {
    // Get language from local storage or use default
    const savedLang = localStorage.getItem('i18nextLng');
    const langObj = Languages.find(lang => lang.code === savedLang);
    return langObj ? langObj.name : "English";
  });
  
  const toggleMenu = () => setShowMenu(!showMenu);
  const handleLoginClick = () => navigate("/login");
  
  const toggleLanguageDropdown = () => {
    setShowLanguageDropdown(!showLanguageDropdown);
    setShowLibraryDropdown(false); // Close library dropdown when language opens
  };
  
  const toggleLibraryDropdown = () => {
    setShowLibraryDropdown(!showLibraryDropdown);
    setShowLanguageDropdown(false); // Close language dropdown when library opens
  };
  
  const changeLanguage = (langName, langCode) => {
    i18n.changeLanguage(langCode);
    setCurrentLanguage(langName);
    setShowLanguageDropdown(false);
  };

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (showLanguageDropdown || showLibraryDropdown) {
        setShowLanguageDropdown(false);
        setShowLibraryDropdown(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showLanguageDropdown, showLibraryDropdown]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full">
      {/* Top Bar */}
      <div className="bg-orange-900 text-white py-2 text-sm flex justify-end px-6 md:px-12">
        <div className="flex items-center gap-4">
          <button onClick={handleLoginClick} className="flex items-center gap-1 hover:text-orange-300">
            <FaUser /> {t("navbar.login")}
          </button>
          <div className="relative">
            <button 
              className="flex items-center gap-1 hover:text-orange-300"
              onClick={(e) => {
                e.stopPropagation();
                toggleLanguageDropdown();
              }}
            >
              <FaGlobe /> {currentLanguage} ▼
            </button>
            
            {/* Language Dropdown */}
            {showLanguageDropdown && (
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-md shadow-lg py-1 z-50">
                {Languages.map(lang => (
                  <button 
                    key={lang.id}
                    className="block w-full text-left px-4 py-2 text-gray-800 hover:bg-orange-100"
                    onClick={(e) => {
                      e.stopPropagation();
                      changeLanguage(lang.name, lang.code);
                    }}
                  >
                    {lang.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="bg-white shadow-md py-3 px-6 md:px-12">
        <div className="flex justify-between items-center">
          {/* Mobile Hamburger on Left Side */}
          <div className="md:hidden flex items-center">
            {showMenu ? (
              <HiMenuAlt1 onClick={toggleMenu} className="cursor-pointer" size={30} />
            ) : (
              <HiMenuAlt3 onClick={toggleMenu} className="cursor-pointer" size={30} />
            )}
          </div>
          
          {/* Logo - Center on mobile, left on desktop */}
          <a href="#home" className="flex items-center gap-3 md:ml-0">
            <img src={Logo} alt="Logo" className="w-24" />
            <span className="text-xl font-semibold text-gray-900">{t("brand.name")}</span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <ul className="flex items-center gap-6">
              {MenuLinks.map(({ id, name, link }) => (
                <li key={id}>
                  <a 
                    href={link} 
                    className="text-lg text-gray-600 font-medium hover:text-orange-600 py-2 border-b-2 border-transparent hover:border-blue-600 transition-colors"
                  >
                    {t(`navbar.${name}`)}
                  </a>
                </li>
              ))}
              
              {/* Library Dropdown */}
              <li className="relative">
                <button
                  className="flex items-center gap-1 text-lg text-gray-600 font-medium hover:text-orange-600 py-2 border-b-2 border-transparent hover:border-blue-600 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleLibraryDropdown();
                  }}
                >
                  {t("navbar.library")} <FaChevronDown className="text-sm" />
                </button>
                
                {/* Library Dropdown Menu - Increased z-index */}
                {showLibraryDropdown && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 border">
                    {library.map(item => {
                      const IconComponent = item.icon;
                      return (
                        <a
                          key={item.id}
                          href={item.link}
                          className="flex items-center gap-3 px-4 py-3 text-gray-700 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                          onClick={() => setShowLibraryDropdown(false)}
                        >
                          <IconComponent className="text-orange-600" />
                          <span>{t(`navbar.${item.code}`)}</span>
                        </a>
                      );
                    })}
                  </div>
                )}
              </li>
            </ul>
          </nav>

          {/* Get Legal Help Button */}
          <div className="flex items-center">
            <button className="bg-orange-600 text-white py-2 px-4 rounded hover:bg-orange-700 transition">
              {t("navbar.getLegalHelp")}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Responsive Menu */}
      <ResponsiveMenu 
        showMenu={showMenu} 
        setShowMenu={setShowMenu} 
        currentLanguage={currentLanguage}
        changeLanguage={(name, code) => changeLanguage(name, code)}
        menuLinks={MenuLinks}
        libraryItems={library}
      />
    </header>
  );
};

export default Navbar;