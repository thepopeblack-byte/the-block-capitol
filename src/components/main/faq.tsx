import { ArrowUpRight, Plus } from "lucide-react";
import { Link } from "react-router-dom";
import { contactEmailUrl } from "../../data/site";

const questions = [
  {
    title: "Who can use the space?",
    answer: "Freelancers, developers, designers, founders and teams are welcome. You can also join a workshop if you’re just starting out in tech.",
  },
  {
    title: "How much does a desk cost?",
    answer: (
      <>
        <a href={contactEmailUrl}>Email us</a> with the dates you have in mind and
        the number of desks you need. We’ll confirm availability, prices and access.
      </>
    ),
  },
  {
    title: "How do I join a cohort?",
    answer: (
      <>
        <a href={contactEmailUrl}>Tell us</a> whether you’re interested in AI or
        blockchain. We’ll share the next dates, entry requirements, fees and
        enrolment details.
      </>
    ),
  },
  {
    title: "Do I need coding experience?",
    answer: (
      <>
        We recommend some programming experience for the blockchain programme.
        For individual workshops, check the <Link to="/events">event details</Link>.
      </>
    ),
  },
  {
    title: "Can I get support before I launch?",
    answer: (
      <>
        Yes. <a href={contactEmailUrl}>Send us a short description</a> of your idea,
        what you’ve tried so far and where you’d like help. Our team will talk
        through the support available to you.
      </>
    ),
  },
];

export default function FAQ() {
  return (
    <section className="home-faq" id="faq" aria-labelledby="faq-title">
      <div>
        <h2 id="faq-title">Common questions<span>.</span></h2>
        <a className="page-link" href={contactEmailUrl}>
          Ask our team <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      </div>
      <div>
        {questions.map(({ title, answer }) => (
          <details className="faq-item" key={title}>
            <summary>
              {title}
              <Plus size={19} aria-hidden="true" />
            </summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
