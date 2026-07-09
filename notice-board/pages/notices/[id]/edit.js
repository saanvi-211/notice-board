import Link from "next/link";
import { prisma } from "../../../lib/prisma";
import NoticeForm from "../../../components/NoticeForm";

export async function getServerSideProps({ params }) {
  const id = Number(params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return { notFound: true };
  }

  const notice = await prisma.notice.findUnique({ where: { id } });
  if (!notice) {
    return { notFound: true };
  }

  return {
    props: {
      notice: JSON.parse(JSON.stringify(notice)),
    },
  };
}

export default function EditNotice({ notice }) {
  return (
    <div className="min-h-screen board-texture">
      <header className="border-b border-cork/40 bg-board/80">
        <div className="max-w-3xl mx-auto px-5 py-5">
          <Link href="/" className="text-sm text-slate hover:text-ink transition">
            ← Back to board
          </Link>
          <h1 className="font-display text-2xl text-ink mt-2">Edit notice</h1>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-5 py-8">
        <NoticeForm initialNotice={notice} noticeId={notice.id} />
      </main>
    </div>
  );
}
