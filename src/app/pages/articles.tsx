import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { articles } from "../../data/articles";
import NotFound from "./not-found";
import "./articles.css";

type Article = (typeof articles)[number];

function StoryMeta({ article }: { article: Article }) {
  return (
    <p className="story-meta">
      <time dateTime={article.published}>{article.publishedLabel}</time>
      <span>{article.readingMinutes} min read</span>
    </p>
  );
}

function Cover({ article }: { article: Article }) {
  return (
    <div className={`story-image story-${article.coverStyle}`}>
      <img src={article.cover} alt={article.coverAlt} width={article.coverWidth} height={article.coverHeight} />
    </div>
  );
}

export default function ArticlesPage() {
  return (
    <main id="main-content" className="site-container articles-page" tabIndex={-1}>
      <header className="page-heading">
        <h1>Articles<span aria-hidden="true">.</span></h1>
        <Link className="page-link" to="/events">View events <ArrowRight size={17} aria-hidden="true" /></Link>
      </header>
      <div className="article-list">
        {articles.map((article) => (
          <article key={article.slug}>
            <Link to={article.path} className="story-link" aria-labelledby={article.slug}>
              <Cover article={article} />
              <StoryMeta article={article} />
              <h2 id={article.slug}>{article.shortTitle} <ArrowUpRight aria-hidden="true" /></h2>
              <p className="story-summary">{article.description}</p>
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}

export function ArticlePage() {
  const { slug } = useParams();
  const article = articles.find((entry) => entry.slug === slug);
  if (!article) return <NotFound />;
  const next = articles.find((entry) => entry.slug !== slug);
  return (
    <main id="main-content" className="site-container article-page" tabIndex={-1}>
      <article>
        <header className="article-header">
          <Link className="page-link" to="/articles"><ArrowLeft size={17} aria-hidden="true" /> All articles</Link>
          <h1>{article.title}</h1>
          <div className="article-byline">
            <span>By {article.author}</span>
            <StoryMeta article={article} />
          </div>
        </header>
        <figure className="article-cover">
          <a href={article.cover} target="_blank" rel="noopener noreferrer" aria-label="View the full event photo in a new tab">
            <Cover article={article} />
          </a>
          <figcaption>{article.coverCaption}</figcaption>
        </figure>
        <div className="article-prose" dangerouslySetInnerHTML={{ __html: article.body }} />
      </article>
      {next && (
        <aside className="read-next">
          <p className="eyebrow">Read next</p>
          <Link to={next.path} className="story-link">
            <Cover article={next} />
            <h2>{next.shortTitle} <ArrowRight aria-hidden="true" /></h2>
          </Link>
        </aside>
      )}
    </main>
  );
}
