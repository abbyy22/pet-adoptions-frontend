import { useState } from "react";

const navigation = [
  { id: "home", label: "Beranda" },
  { id: "pets", label: "Hewan tersedia" },
  { id: "guide", label: "Panduan adopsi" },
  { id: "contact", label: "Kontak" },
  { id: "admin", label: "Kelola data" },
  { id: "login", label: "Masuk" },
];

export default function Header({ currentPage }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand-group">
          <img
            className="brand-logo"
            src="https://lh3.googleusercontent.com/aida/AEtjO1V3KhZWWvzj1u6JU9s52XxhQDMM6oWZBT-mbluEpMD9apvFI4243Pw13kJ7F8fntETDEoSv60gMnJhmgsEj-fxG8etQGL9J8YUJsm70TPWLpPfQ8zaA7CYuP5SSldcjrC-vh-s3Mx4dHGWAeK_ipgfg7ewDHGhB94Y1t-xgQzfKw2WNmMTwPSY_Kout1OkIrqWTdrqLxXelZow_7KS34luukIrwFivzpmtTOhx2KpcgnB3v4zXKyHPRMQ"
            alt=""
          />
          <a href="#home" className="brand-name">
            PawHome
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={menuOpen ? "Tutup navigasi" : "Buka navigasi"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="material-symbols-outlined">
            {menuOpen ? "close" : "menu"}
          </span>
        </button>

        <nav
          className={`main-nav${menuOpen ? " open" : ""}`}
          aria-label="Navigasi utama"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link${currentPage === id ? " active" : ""}`}
              aria-current={currentPage === id ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#contact" className="hotline-btn">
            <span className="material-symbols-outlined icon-md">call</span>
            <span>Hubungi PawHome</span>
          </a>
        </div>
      </div>
    </header>
  );
}
