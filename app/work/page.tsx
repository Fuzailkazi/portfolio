import { pmPortfolio } from "@/content/pm-portfolio";
import Image from "next/image";
import Link from "next/link";
import { experience } from "@/content/experience";

function renderEmphasis(text: string) {
  return text.split(/(\*\*.*?\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index} className="font-semibold text-text">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

export default function WorkPage() {
  return (
    <div className="shell collection-page">
      <header className="page-intro">
        <h1>Experience</h1>
        <p>{pmPortfolio.workIntro}</p>
      </header>
      {experience.map((item) => (
        <article
          className="experience-detail"
          id={item.company.toLowerCase().replaceAll(" ", "-")}
          key={item.company}
        >
          <div>
            <span className="small-label">{item.period}</span>
            <div className="flex items-center gap-2">
              {item.logo && (
                <Image
                  src={item.logo}
                  alt=""
                  width={36}
                  height={36}
                  className="size-9 shrink-0 rounded-md border border-border bg-white object-contain"
                />
              )}
              <h2>{item.displayCompany ?? item.company}</h2>
            </div>
            <p className="item-role">{item.role}</p>
          </div>
          <div>
            <p className="experience-summary">{renderEmphasis(item.summary)}</p>
            <ul className="contribution-list">
              {item.contributions.map((line) => (
                <li key={line}>{renderEmphasis(line)}</li>
              ))}
            </ul>
            {item.href && (
              <Link className="text-link" href={item.href}>
                {item.linkLabel ?? "Read the product case study →"}
              </Link>
            )}
          </div>
        </article>
      ))}
      <aside className="related-panel">
        <h2>More product thinking</h2>
        <p>
          Explore my fellowship case studies and independent exercises, from activation strategy to
          UX audits.
        </p>
        <Link className="text-link" href="/case-studies">
          Explore product case studies →
        </Link>
      </aside>
    </div>
  );
}
