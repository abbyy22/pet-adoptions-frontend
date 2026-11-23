const navigation = [
  { id: "home", label: "Home" },
  { id: "pets", label: "Available Pets" },
  { id: "guide", label: "Adoption Guide" },
  { id: "contact", label: "Contact & Application" },
];

export default function Header({ currentPage }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="brand-group">
          <img
            className="brand-logo"
            src="https://lh3.googleusercontent.com/aida/AEtjO1V3KhZWWvzj1u6JU9s52XxhQDMM6oWZBT-mbluEpMD9apvFI4243Pw13kJ7F8fntETDEoSv60gMnJhmgsEj-fxG8etQGL9J8YUJsm70TPWLpPfQ8zaA7CYuP5SSldcjrC-vh-s3Mx4dHGWAeK_ipgfg7ewDHGhB94Y1t-xgQzfKw2WNmMTwPSY_Kout1OkIrqWTdrqLxXelZow_7KS34luukIrwFivzpmtTOhx2KpcgnB3v4zXKyHPRMQ"
            alt="PawHome Logo"
          />
          <a href="#home" className="brand-name">
            PawHome
          </a>
        </div>

        <nav className="main-nav" aria-label="Navigasi utama">
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`nav-link${currentPage === id ? " active" : ""}`}
              aria-current={currentPage === id ? "page" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#contact" className="hotline-btn">
            <span className="material-symbols-outlined icon-md">call</span>
            <span>Hotline: (555) 019-PAWS</span>
          </a>
          <button type="button" className="icon-btn" aria-label="Notifications">
            <span className="material-symbols-outlined icon-xl">
              notifications
            </span>
          </button>
          <img
            className="avatar-img"
            src="https://lh3.googleusercontent.com/aida/AEtjO1V1bz20LVPWrUysdEMgLwcaz2mRcQO095zYLzNnjFplH2S3X_47yOEvb4OkyuSZ76bui8UaQjsVJtALQOiv5MPnWuotIlGDjqH-cquq7jqKyK6yr_tyyyYSPDg9TyCzUgpllURoxbmVfqPSC41Xa8qUp4q-mGCoOK4RwNsjsp2jVazPtCXgeoZn_hWF3kunD5sWrZKx5szsRympKllAwqnzW2-oFSZtQFjfU9jOBw-BiXrpB4gmUtr7UD4"
            alt="Profile"
          />
        </div>
      </div>
    </header>
  );
}
