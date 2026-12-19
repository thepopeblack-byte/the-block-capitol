import FAQ from "./faq";
import HeroSection from "./hero";
import JoinNetwork from "./join-network";
import WhoWeAre from "./who-we-are";
import Partners from "./partners";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { beyondNysc } from "../../data/site";
import { useUpcomingEvent } from "../../lib/use-upcoming-event";
import "./home.css";

export default function HomePage() {
  const upcoming = useUpcomingEvent();
  return (
    <main className="site-container home" id="main-content" tabIndex={-1}>
      <HeroSection />
      {upcoming && (
        <Link className="home-event" to="/events#beyond-nysc">
          <span className="eyebrow">Up next</span>
          <strong>{beyondNysc.title}</strong>
          <time dateTime={beyondNysc.date}>{beyondNysc.dates} · {beyondNysc.time} WAT</time>
          <span className="page-link">
            View workshop <ArrowRight size={17} aria-hidden="true" />
          </span>
        </Link>
      )}
      <WhoWeAre />
      <JoinNetwork />
      <Partners />
      <FAQ />
    </main>
  );
}
