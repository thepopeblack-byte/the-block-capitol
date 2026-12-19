import { ArrowUpRight } from "lucide-react";
import { contactEmailUrl, courses } from "../../data/site";

export default function BlockchainCourses({ expanded }: { expanded: boolean }) {
  return (
    <div id="course-outline" className="course-outline" hidden={!expanded}>
      <h3>Four months of blockchain development</h3>
      <ol>
        {courses.map(({ title, description }) => (
          <li key={title}>
            <h4>{title}</h4>
            <p>{description}</p>
          </li>
        ))}
      </ol>
      <a className="page-link" href={contactEmailUrl + "?subject=Cohort%20enrolment"}>
        Ask about the next cohort <ArrowUpRight size={17} aria-hidden="true" />
      </a>
    </div>
  );
}
