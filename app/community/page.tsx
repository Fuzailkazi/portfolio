import type { Metadata } from "next";
import Link from "next/link";
import { MetricGrid } from "@/components/ui/MetricGrid";

export const metadata: Metadata = {
  title: "Community work",
  description: "Fuzail Kazi’s developer community work across India.",
};

export default function CommunityPage() {
  return (
    <div className="shell collection-page">
      <div className="mx-auto max-w-[640px]">
        <header className="page-intro">
          <h1>Community work</h1>
          <p>I bring developers together through hackathons, technical talks, and live builds.</p>
        </header>
        <MetricGrid
          className="story-evidence"
          metrics={[{ value: "15", label: "events across India" }]}
        />
        <section className="related-panel" aria-labelledby="event-stories">
          <h2 id="event-stories">Event stories & photos</h2>
          <p>I’ll share photos and notes from the events here as I put the archive together.</p>
          <Link className="text-link" href="/work/armoriq#developer-relations">
            Read about my developer relations work →
          </Link>
        </section>
      </div>
    </div>
  );
}
