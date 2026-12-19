import { Link } from "react-router-dom";
import { partners } from "../../data/site";
import "./partners.css";

export default function Partners() {
  return (
    <section className="hub-partners" id="partners" aria-labelledby="partners-title">
      <h2 id="partners-title">Our partners</h2>
      <ul>
        {partners.map(({ name, logo, href, action }) => (
          <li key={name}>
            <Link to={href} title={action}>
              {logo ? <img src={logo} width="487" height="305" alt={name} loading="lazy" /> : name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
