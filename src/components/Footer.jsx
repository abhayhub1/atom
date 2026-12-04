import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__copy">
          Atmos Almanac · Client-side React SPA with live REST telemetry &amp; Local Storage persistence.
        </p>
        <nav aria-label="Footer" className="footer__links">
          <Link to="/">Dashboard</Link>
          <Link to="/about">About</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
