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
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="text-title-md">Sanctuary Hours &amp; Location</h3>
          <div className="footer-info-list">
            <p className="footer-info-item">
              <span className="material-symbols-outlined icon-md text-tertiary">location_on</span>
              <span>1424 Meadowood Trail, Haven Hill, CA 90210</span>
            </p>
            <p className="footer-info-item">
              <span className="material-symbols-outlined icon-md text-tertiary">schedule</span>
              <span>Tue – Sun: 10:00 AM – 6:00 PM<br />Mondays: Dedicated Intake &amp; Vet Care</span>
            </p>
            <p className="footer-info-item">
              <span className="material-symbols-outlined icon-md text-tertiary">support_agent</span>
              <span>Emergency Line: (555) 019-7297</span>
            </p>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="text-title-md">Connect &amp; Community</h3>
          <p className="text-body-sm">Follow foster stories, clinic updates, and heart-warming adoption celebrations across our channels.</p>
          <div className="social-row">
            <a href="#contact" className="social-circle" aria-label="Share">
              <span className="material-symbols-outlined">share</span>
            </a>
            <a href="#contact" className="social-circle" aria-label="Camera">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
            <a href="#contact" className="social-circle" aria-label="Video">
              <span className="material-symbols-outlined">smart_display</span>
            </a>
            <a href="#contact" className="social-circle" aria-label="Mail">
              <span className="material-symbols-outlined">mail</span>
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2025 PawHome Pet Adoption Sanctuary. A registered 501(c)(3) nonprofit organization. All rights reserved.</p>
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
