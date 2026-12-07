import Link from "next/link";
import { site } from "@/content/site";
import { substackWriting } from "@/content/substack-writing";
import { formatNoteDate, getAllNotes } from "@/lib/notes";

export default async function NotesPage() {
  const notes = await getAllNotes();

  return (
    <div className="shell collection-page">
      <div className="mx-auto max-w-[780px]">
        <header className="page-intro">
          <h1>{site.pages.notes}</h1>
          <p>{site.notes.intro}</p>
        </header>
        {notes.map((note) => (
          <Link
            key={note.slug}
            href={`/notes/${note.slug}`}
            className="group block cursor-pointer border-b border-border py-[18px]"
          >
            <b className="text-[16px] font-semibold transition-colors duration-150 group-hover:text-accent">
              {note.title}
            </b>
            <p className="mt-1 text-[13px] text-text-2">{note.excerpt}</p>
          </Link>
        ))}
        <section
          id="armoriq-substack"
          className="portfolio-section"
          aria-labelledby="substack-heading"
        >
          <div className="section-heading">
            <h2 id="substack-heading">ArmorIQ Substack</h2>
          </div>
          <p className="section-intro">Published posts I contributed to with the ArmorIQ team.</p>
          {substackWriting.map((post) => (
            <a
              className="writing-row"
              href={`https://armoriq.substack.com/p/${post.slug}`}
              key={post.slug}
            >
              <div>
                <h3>
                  {post.title} <span aria-hidden="true">↗</span>
                </h3>
                <p>{post.excerpt}</p>
                <time className="small-label mt-2 block" dateTime={post.date}>
                  {formatNoteDate(post.date)}
                </time>
              </div>
            </a>
          ))}
        </section>
      </div>
    </div>
  );
}
