import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BlockchainCourses from "./block-chain-courses";
import BuildingTheFuture from "./building-the-future";
import FAQ from "./faq";
import HeroSection from "./hero";
import JoinNetwork from "./join-network";
import WhoWeAre from "./who-we-are";
import Partners from "./partners";
import { beyondNysc } from "../../data/site";
import { useUpcomingEvent } from "../../lib/use-upcoming-event";

export default function HomePage() {
  const upcoming = useUpcomingEvent();
  return (
    <main id="main-content" tabIndex={-1}>
      <HeroSection />
      {upcoming && <section
        className="feature-section"
        aria-labelledby="event-announcement"
      >
        <div className="site-container">
          <div className="featured-event">
            <img
              src={beyondNysc.flyer}
              alt="Beyond NYSC workshop flyer"
              width="160"
              height="213"
              loading="lazy"
            />
            <div className="featured-event-copy">
              <p className="eyebrow">Next at the hub</p>
              <h2 id="event-announcement">{beyondNysc.title}</h2>
              <p>
                A workshop for outgoing corps members on scholarships, remote
                tech roles and finding work after your service year.
              </p>
            </div>
            <div className="featured-event-aside">
              <p>
                <strong>{beyondNysc.dates}</strong>
                {beyondNysc.time} WAT
                <br />
                Kaduna, Nigeria
              </p>
              <Link className="button button-primary" to="/events#beyond-nysc">
                View workshop <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>}
      <WhoWeAre />
      <BlockchainCourses />
      <BuildingTheFuture />
      <JoinNetwork />
      <Partners />
      <FAQ />
    </main>
  );
}
