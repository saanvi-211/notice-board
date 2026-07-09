import Link from "next/link";
import NoticeForm from "../../components/NoticeForm";

export default function NewNotice() {
  return (
    <div className="min-h-screen board-texture">
      <header className="border-b border-cork/40 bg-board/80">
        <div className="max-w-3xl mx-auto px-5 py-5">
          <Link href="/" className="text-sm text-slate hover:text-ink transition">
            ← Back to board
          </Link>
          <h1 className="font-display text-2xl text-ink mt-2">Post a new notice</h1>
        </div>
      </header>
      <main className="max-w-3xl mx-auto px-5 py-8">
        <NoticeForm />
      </main>
    </div>
  );
}
