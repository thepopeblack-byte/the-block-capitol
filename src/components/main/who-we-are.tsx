import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { contactEmailUrl, streetAddress } from "../../data/site";
import BlockchainCourses from "./block-chain-courses";

export default function WhoWeAre() {
  const { hash } = useLocation();
  const [expanded, setExpanded] = useState(hash === "#blockchain-curriculum");

  useEffect(() => {
    if (hash === "#blockchain-curriculum") setExpanded(true);
  }, [hash]);

  return (
    <section className="hub" id="who-we-are" aria-labelledby="hub-title">
      <h2 className="eyebrow" id="hub-title">Our hub</h2>
      <div className="hub-services">
        <div>
          <h3>Coworking</h3>
          <p>
            Work on your own or bring your team to our shared workspace
            at {streetAddress} in Kaduna.
          </p>
          <a className="page-link" href={contactEmailUrl + "?subject=Coworking%20availability"}>
            Ask about a desk <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div id="building-the-future">
          <h3>Startup support</h3>
          <p>
            Share your idea with our team. We can help you find collaborators
            and explore incubation for your startup.
          </p>
          <a className="page-link" href={contactEmailUrl + "?subject=Startup%20support"}>
            Discuss your idea <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div id="blockchain-courses">
          <h3>Learning cohorts</h3>
          <p>
            Explore AI in practical workshops or learn to build Web3 apps
            in our four-month blockchain programme.
          </p>
          <button
            id="blockchain-curriculum"
            tabIndex={0}
            type="button"
            className="page-link"
            aria-expanded={expanded}
            aria-controls="course-outline"
            onClick={() => setExpanded(!expanded)}
          >
            Blockchain curriculum <ChevronDown size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
      <BlockchainCourses expanded={expanded} />
    </section>
  );
}
