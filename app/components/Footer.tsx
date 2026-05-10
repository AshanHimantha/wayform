export default function Footer() {
  return (
    <div className="footer">
      <div className="footer-columns">
        <div>
          <p className="footer-col-title">Let&apos;s Collaborate</p>
          <a
            href="https://cal.com/wayformstudio/onboarding?user=wayformstudio"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-start-project"
          >
            <div className="btn-start-project-arrow">
              <div className="btn-start-project-arrow-inner" />
            </div>
            <span className="btn-start-project-text">Start a Project</span>
          </a>
        </div>
        <div>
          <p className="footer-col-title">Social</p>
          <div className="footer-social-item">
            <a
              href="https://www.instagram.com/wayform.studio/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Instagram
            </a>
            <svg className="red-square" viewBox="0 0 9 9" fill="none">
              <use href="#red-square" />
            </svg>
          </div>
          <div className="footer-social-item">
            <a
              href="https://www.facebook.com/profile.php?id=61587594714172"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Facebook
            </a>
            <svg className="red-square" viewBox="0 0 9 9" fill="none">
              <use href="#red-square" />
            </svg>
          </div>
          <div className="footer-social-item">
            <span className="footer-link" style={{ cursor: "default" }}>Behance</span>
            <svg className="red-square" viewBox="0 0 9 9" fill="none">
              <use href="#red-square" />
            </svg>
          </div>
        </div>
        <div>
          <p className="footer-col-title">Email</p>
          <a href="mailto:contact.wayform@gmail.com" className="footer-link">
            <span className="footer-link-value">contact.wayform@gmail.com</span>
          </a>
          <p className="footer-col-title" style={{ marginTop: "16px" }}>Phone</p>
          <span className="footer-link">
            <span className="footer-link-value">+94 70 4550 624</span>
          </span>
        </div>
      </div>
      <div className="footer-divider">
        <svg viewBox="0 0 1042 3" fill="none">
          <use href="#divider-line" />
        </svg>
      </div>
      <div className="footer-bottom">
        <div className="footer-logo-small">
          <svg width="21" height="22" viewBox="0 0 21 22" fill="none">
            <use href="#logo-w" />
          </svg>
        </div>
        <p className="footer-copyright">
          Wayform.Studio (c) 2025
        </p>
        <p className="footer-copyright">Made beyond the obvious.</p>
      </div>
    </div>
  );
}
