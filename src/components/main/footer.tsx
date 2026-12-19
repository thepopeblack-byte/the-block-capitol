import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { contactEmail, contactEmailUrl, whatsappUrl } from "../../data/site";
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
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-about">
            <Link className="brand" to="/" aria-label="The BlockCapitol home">
              <img src="/main-logo.png" alt="" width="42" height="46" />
              <span>
                <span className="brand-small">The</span>
                <span>
                  Block<span className="brand-accent">Capitol</span>
                </span>
              </span>
            </Link>
            <span className="footer-location">
              <MapPin size={15} aria-hidden="true" /> Kaduna, Nigeria
            </span>
            <a className="footer-email" href={contactEmailUrl}>
              <Mail size={15} aria-hidden="true" />
              <span>{contactEmail}</span>
            </a>
          </div>
          <nav aria-label="Explore BlockCapitol">
            <h3>Explore</h3>
            <Link to="/#who-we-are">Our hub</Link>
            <Link to="/#blockchain-courses">Cohorts</Link>
            <Link to="/events">Events</Link>
            <Link to="/articles">Articles</Link>
            <Link to="/#partners">Partners</Link>
            <Link to="/#faq">FAQs</Link>
          </nav>
          <nav aria-label="Connect with BlockCapitol">
            <h3>Connect</h3>
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon size={15} aria-hidden="true" />
                {name}
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} The BlockCapitol. All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}
