import { Button } from "../form/button";
import { whatsappUrl } from "../../data/site";

export default function JoinNetwork() {
  return (
    <section
      className="home-community"
      id="join-network"
      aria-labelledby="community-title"
    >
      <div>
        <h2 id="community-title">Meet the community<span>.</span></h2>
        <p>
          Introduce yourself, find someone to work with and hear about
          upcoming workshops and meetups in Kaduna.
        </p>
        <Button text="Join us on WhatsApp" href={whatsappUrl} variant="light" />
      </div>
      <img
        src="/blockcapitol-builders.jpg"
        srcSet="/blockcapitol-builders-small.jpg 640w, /blockcapitol-builders.jpg 1200w"
        sizes="(max-width: 767px) 100vw, (max-width: 1240px) 50vw, 580px"
        alt="Community members working on laptops at a BlockCapitol workshop"
        width="1200"
        height="1600"
        loading="lazy"
      />
    </section>
  );
}
