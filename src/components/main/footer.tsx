import { Link } from "react-router-dom";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { contactEmail, contactEmailUrl, hubAddress, hubCity, hubMapUrl, streetAddress, whatsappUrl } from "../../data/site";
import "./footer.css";

const socials = [
  { name: "WhatsApp", href: whatsappUrl, icon: FaWhatsapp },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/company/theblockcapitol",
    icon: FaLinkedinIn,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@TheBlockCapitol",
    icon: FaYoutube,
  },
  { name: "X", href: "https://x.com/theblockcapitol", icon: FaXTwitter },
];

export default function Footer() {
  return (
    <footer className="site-footer" id="footer">
      <div className="site-container footer-layout">
        <div className="footer-identity">
          <Link className="brand" to="/" aria-label="The BlockCapitol home">
            <img src="/main-logo.png" alt="" width="42" height="46" />
            <span>
              <span className="brand-small">The</span>
              <span>
                Block<span className="brand-accent">Capitol</span>
              </span>
            </span>
          </Link>
          <a
            className="footer-location"
            href={hubMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${hubAddress} (open in Google Maps)`}
            title="Open in Google Maps"
          >
            <MapPin size={16} aria-hidden="true" />
            <span>{streetAddress}, <span>{hubCity}</span></span>
          </a>
        </div>

        <nav className="footer-explore" aria-labelledby="footer-explore-title">
          <h2 id="footer-explore-title">Explore</h2>
          <div className="footer-links">
            <Link to="/#who-we-are">Our hub</Link>
            <Link to="/#blockchain-courses">Cohorts</Link>
            <Link to="/#partners">Partners</Link>
            <Link to="/events">Events</Link>
            <Link to="/articles">Articles</Link>
            <Link to="/#faq">FAQs</Link>
          </div>
        </nav>

        <section className="footer-connect" aria-labelledby="footer-contact-title">
          <h2 id="footer-contact-title">Get in touch</h2>
          <a className="footer-email" href={contactEmailUrl}>
            {contactEmail}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <nav className="footer-socials" aria-label="Social channels">
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                title={name}
              >
                <Icon size={20} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </section>

        <small className="footer-copyright">
          © {new Date().getFullYear()} The BlockCapitol. All rights reserved.
        </small>
        <a
          className="footer-top"
          href="#main-content"
          aria-label="Back to top"
          title="Back to top"
          onClick={(event) => {
            // Keep repeat activations independent of router scroll restoration.
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            document.getElementById("main-content")?.focus({ preventScroll: true });
            window.scrollTo(0, 0);
          }}
        >
          <ArrowUp size={22} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
