import Link from "next/link";
import { useState } from "react";
import { prisma } from "../lib/prisma";
import NoticeCard from "../components/NoticeCard";

// Deterministic small tilt per card index so the corkboard feels pinned
// rather than perfectly grid-aligned, without random layout shift on re-render.
const TILTS = [-1.2, 0.8, -0.5, 1.4, -1.6, 0.5, 1.1, -0.9];

export async function getServerSideProps() {
  const notices = await prisma.notice.findMany({
    orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
  });

  return {
    props: {
      notices: JSON.parse(JSON.stringify(notices)),
    },
  };
}

export default function Home({ notices: initialNotices }) {
  const [notices, setNotices] = useState(initialNotices);

  function handleDeleted(id) {
    setNotices((prev) => prev.filter((n) => n.id !== id));
  }

  return (
    <div className="min-h-screen board-texture">
      <header className="border-b border-cork/40 bg-board/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-5 py-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate">Reno Platforms</p>
            <h1 className="font-display text-2xl text-ink">Notice Board</h1>
          </div>
          <Link
            href="/notices/new"
            className="bg-ink text-board font-semibold text-sm px-4 py-2.5 rounded-sm hover:bg-ink/90 transition whitespace-nowrap"
          >
            + New notice
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-5 py-8">
        {notices.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-xl text-ink mb-2">The board is empty.</p>
            <p className="text-slate mb-6">Post the first notice to get things started.</p>
            <Link
              href="/notices/new"
              className="bg-ink text-board font-semibold text-sm px-4 py-2.5 rounded-sm hover:bg-ink/90 transition"
            >
              + New notice
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 pt-3">
            {notices.map((notice, i) => (
              <NoticeCard
                key={notice.id}
                notice={notice}
                onDeleted={handleDeleted}
                tilt={TILTS[i % TILTS.length]}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
