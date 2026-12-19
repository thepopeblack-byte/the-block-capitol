import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, ChevronDown,
  Expand, Images, MapPin, X,
} from "lucide-react";
import {
  beyondNysc, buildSeries, edgeWalletEvent, edgeWalletMeetup, partners, whatsappUrl,
} from "../../data/site";
import { buildSeriesArticle, edgeWalletArticle } from "../../data/article-metadata";
import { useUpcomingEvent } from "../../lib/use-upcoming-event";
import "./events.css";

const photos = [
  ...edgeWalletEvent.photos,
  {
    src: "/blockcapitol-community.jpg",
    alt: "Community members standing together at The BlockCapitol in Kaduna",
    caption: "A group photo at The BlockCapitol.",
  },
  {
    src: "/blockcapitol-workshop.jpg",
    alt: "Participants listening to a workshop at the hub",
    caption: "A workshop at the hub in Kaduna.",
  },
];

function Gallery({ label, count = photos.length }: { label: string; count?: number }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const move = (step: number) => setIndex((current) => (current + count + step) % count);
  const photo = photos[index];

  return (
    <>
      <button type="button" className="page-link" onClick={() => {
        setIndex(0);
        dialog.current?.showModal();
      }}>
        <Images aria-hidden="true" size={17} /> {label}
      </button>
      <dialog
        className="event-gallery"
        ref={dialog}
        aria-label={label}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <button type="button" className="gallery-close" aria-label="Close photos" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
          <img src={photo.src} alt={photo.alt} loading="lazy" />
          <div className="gallery-controls">
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ArrowLeft /></button>
            <p aria-live="polite">{index + 1} / {count} · {photo.caption}</p>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}><ArrowRight /></button>
          </div>
        </div>
      </dialog>
    </>
  );
}

function Workshop() {
  return (
    <article className="workshop" id="beyond-nysc" aria-labelledby="workshop-title">
      <a className="workshop-art" href={beyondNysc.flyer} target="_blank" rel="noopener noreferrer"
        aria-label="View the full Beyond NYSC flyer in a new tab">
        <img src={beyondNysc.flyer} width="1086" height="1448" alt="Outgoing corps members learning together at laptops" />
        <span><Expand size={15} aria-hidden="true" /> View flyer</span>
      </a>
      <div className="workshop-copy">
        <p className="eyebrow">Up next</p>
        <h2 id="workshop-title">{beyondNysc.title}</h2>
        <p className="workshop-summary">
          Finishing your service year? Explore international scholarships,
          remote tech careers and how to land your next job.
        </p>
        <div className="workshop-facts">
          <p><CalendarDays aria-hidden="true" size={18} />
            <span><time dateTime={beyondNysc.date}>{beyondNysc.dates}</time> <span>{beyondNysc.time} WAT</span></span>
          </p>
          <p><MapPin aria-hidden="true" size={18} /> {beyondNysc.venue}</p>
        </div>
        <div className="workshop-actions">
          <a className="button button-primary" href={beyondNysc.rsvpUrl} target="_blank" rel="noopener noreferrer">
            Reserve your spot <ArrowUpRight size={19} aria-hidden="true" />
          </a>
          <details>
            <summary className="page-link">Session details <ChevronDown size={17} aria-hidden="true" /></summary>
            <div className="workshop-agenda">
              <p>For outgoing NYSC corps members, in partnership with {beyondNysc.partners.join(" and ")}.</p>
              <dl>
                {beyondNysc.topics.map(({ title, description }) => (
                  <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
                ))}
              </dl>
              <p>Light refreshments will be served.</p>
            </div>
          </details>
        </div>
      </div>
    </article>
  );
}

const recaps = [
  {
    id: "edge-wallet-meetup-kaduna",
    event: edgeWalletMeetup,
    article: edgeWalletArticle,
    copy: "Twenty attendees explored privacy and self‑custody with Africa’s Talking Community Kaduna. The session recorded 12 verified wallet setups.",
  },
  {
    id: "build-series-kaduna",
    event: buildSeries,
    article: buildSeriesArticle,
    copy: "Six teams presented ideas for housing, local businesses and Web3. Three teams shared ₦180,000 in awards.",
  },
];

export default function EventsPage() {
  const upcoming = useUpcomingEvent();
  return (
    <main id="main-content" className="site-container events-page" tabIndex={-1}>
      <header className="page-heading">
        <h1>Events<span aria-hidden="true">.</span></h1>
        {upcoming && <Link className="page-link" to="#past-events">Past events <ArrowDown size={17} aria-hidden="true" /></Link>}
      </header>
      {upcoming ? <Workshop /> : (
        <div className="event-updates">
          <p>Get the next workshop announcement on WhatsApp.</p>
          <a className="page-link" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            Join the community <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      )}
      <section id="past-events" aria-labelledby="past-title">
        <header className="archive-heading">
          <h2 id="past-title">Past events</h2>
          <Gallery label="Hub photos" />
        </header>
        <div className="archive-grid">
          {!upcoming && (
            <article id="beyond-nysc">
              <div className="workshop-art">
                <img src={beyondNysc.flyer} width="1086" height="1448" alt="Corps members at laptops on the Beyond NYSC flyer" />
              </div>
              <p className="story-meta"><time dateTime={beyondNysc.date}>{beyondNysc.dates}</time></p>
              <h3>{beyondNysc.title}</h3>
              <p>A post-service career and tech workshop with {beyondNysc.partners.join(" and ")} on scholarships, remote work and job readiness.</p>
              <a className="page-link" href={beyondNysc.flyer} target="_blank" rel="noopener noreferrer">View flyer <ArrowUpRight size={16} aria-hidden="true" /></a>
            </article>
          )}
          {recaps.map(({ id, event, article, copy }) => (
            <article key={id} id={id}>
              <div className={`story-image story-${article.coverStyle}`}>
                <img src={article.cover} alt={article.coverAlt} width={article.coverWidth} height={article.coverHeight} loading="lazy" />
              </div>
              <p className="story-meta">{event.dates}</p>
              <h3>{event.title}</h3>
              <p>{copy}</p>
              <div className="archive-links">
                <Link className="page-link" to={`/articles/${article.slug}`} aria-label={`Read recap of ${event.title}`}>
                  Read recap <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a className="page-link" href={event.flyer} target="_blank" rel="noopener noreferrer" aria-label={`View ${event.title} flyer`}>
                  Flyer <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
          <article id="edge-wallet-community">
            <div className="story-image">
              <img src={photos[0].src} alt={photos[0].alt} width="1080" height="810" loading="lazy" />
            </div>
            <p className="story-meta">Community session</p>
            <h3>{edgeWalletEvent.title}</h3>
            <p>Edge Wallet brought the community together for a learning session at our Kaduna hub.</p>
            <Gallery label="Event photos" count={edgeWalletEvent.photos.length} />
          </article>
        </div>
      </section>
      <section className="event-partners" id="partners" aria-labelledby="partners-title">
        <h2 id="partners-title">Our partners</h2>
        <ul>
          {partners.map(({ name, logo, href }) => (
            <li key={name}>
              <Link to={href}>{logo ? <img src={logo} width="487" height="305" alt={name} loading="lazy" /> : name}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
