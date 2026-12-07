const currentYear = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="site-footer">
    <div className="footer-inner">
      <div className="footer-grid">
        <div className="footer-col">
          <div className="brand-group">
            <span className="material-symbols-outlined icon-2xl text-primary">pets</span>
            <span className="brand-name">PawHome</span>
          </div>
          <p className="text-body-sm">
            Providing compassionate sanctuary, rehabilitation, and dignified forever homes for vulnerable animals through community-guided foster advocacy and structured ethical adoption care.
          </p>
        </div>

        <div className="footer-col">
          <h3 className="text-title-md">Quick Navigation</h3>
          <ul className="footer-links">
            <li><a href="#home">Home Sanctuary</a></li>
            <li><a href="#pets">Available Rescues</a></li>
            <li><a href="#guide">Adoption Process &amp; Criteria</a></li>
            <li><a href="#contact">Apply to Foster or Adopt</a></li>
            <li><a href="#admin">Kelola Data Hewan</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="text-title-md">Sanctuary Hours &amp; Location</h3>
          <div className="footer-info-list">
            <p className="footer-info-item">
              <span className="material-symbols-outlined icon-md text-tertiary">location_on</span>
              <span>Jl. Cemara Asri No. 42, Jakarta Selatan, DKI Jakarta</span>
            </p>
            <p className="footer-info-item">
              <span className="material-symbols-outlined icon-md text-tertiary">schedule</span>
              <span>Senin – Minggu: 09:00 – 17:00 WIB<br />Kunjungan dengan reservasi</span>
            </p>
            <p className="footer-info-item">
              <span className="material-symbols-outlined icon-md text-tertiary">support_agent</span>
              <span>Hotline PawHome: +62 811-2345-6789</span>
            </p>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="text-title-md">Connect &amp; Community</h3>
          <p className="text-body-sm">Follow foster stories, clinic updates, and heart-warming adoption celebrations across our channels.</p>
          <div className="social-row">
            <a href="https://www.facebook.com/sharer/sharer.php?u=https%3A%2F%2Fpawhome.id" className="social-circle" aria-label="Bagikan PawHome" target="_blank" rel="noreferrer">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a href="https://www.instagram.com/pawhome.id/" className="social-circle" aria-label="Instagram PawHome" target="_blank" rel="noreferrer">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a href="https://www.youtube.com/results?search_query=PawHome+adopsi+hewan" className="social-circle" aria-label="Video PawHome" target="_blank" rel="noreferrer">
              <span className="material-symbols-outlined">smart_display</span>
            </a>
            <a href="mailto:halo@pawhome-shelter.org" className="social-circle" aria-label="Email PawHome">
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {currentYear} PawHome Pet Adoption Sanctuary.</p>
        <div className="footer-legal-links">
          <a href="#guide">Privacy Policy</a>
          <a href="#guide">Terms of Adoption</a>
          <a href="#contact">Shelter Licensing</a>
        </div>
      </div>
    </div>
  </footer>
  );
}
