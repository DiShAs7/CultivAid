import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">

        <div className="footer-brand">
          <span>🌱 CultivAid</span>
          <p>Empowering farmers with knowledge,<br />tools, and expert guidance.</p>
        </div>

        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/guidance">Guidance & Resources</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/signup">Sign Up</a></li>
          </ul>
        </div>

        <div className="footer-contact">
          <h4>Contact</h4>
          <p>📧 support@cultivaid.com</p>
          <p>📞 1800-XXX-XXXX</p>
          <p>🌐 www.cultivaid.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2025 CultivAid — All rights reserved 🌾</p>
      </div>
    </footer>
  )
}

export default Footer