import { Link } from "@tanstack/react-router";
import { BOOKING_URL } from "@/components/site-header";
import navLogo from "@/assets/tvc-nav-logo.png";

export function SiteFooter() {
  return (
    <footer>
      <img src={navLogo} alt="" />
      <p>Copyright 2026 The Virtual Clinic LLC</p>
      <nav className="footer-links" aria-label="Footer">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
          Book care
        </a>
      </nav>
    </footer>
  );
}
