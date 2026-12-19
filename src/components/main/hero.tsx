import { ArrowDown } from "lucide-react";
import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section id="hero" aria-labelledby="home-title">
      <div className="home-intro">
        <h1 id="home-title">
          A home for tech{" "}<br />
          in <span>Kaduna.</span>
        </h1>
        <div>
          <p>
            Work alongside local founders and developers, join an AI or
            blockchain cohort, or get help launching your startup.
          </p>
          <Link className="button button-primary" to="/#who-we-are">
            Explore the hub <ArrowDown size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
      <img
        className="home-panorama"
        src="/articles/build-series-kaduna/community.jpg"
        alt="Participants at The BlockCapitol Build Series in Kaduna"
        width="1800"
        height="1200"
      />
    </section>
  );
}
