import { useState } from "react";
import { useRouter } from "next/router";

const CATEGORY_STYLES = {
  Exam: "bg-exam/10 text-exam border-exam/30",
  Event: "bg-event/10 text-event border-event/30",
  General: "bg-general/10 text-general border-general/30",
};

function formatDate(d) {
  const date = new Date(d);
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NoticeCard({ notice, onDeleted, tilt }) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");

  const isUrgent = notice.priority === "Urgent";

  async function handleDelete() {
    setDeleting(true);
    setError("");
    try {
      const res = await fetch(`/api/notices/${notice.id}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        throw new Error("Delete failed");
      }
      onDeleted(notice.id);
    } catch (err) {
      setError("Couldn't delete this notice. Try again.");
      setDeleting(false);
      setConfirming(false);
    }
  }

  return (
    <div
      className="notice-card relative bg-[#FBF8F1] border border-cork/40 rounded-sm shadow-card p-5 flex flex-col gap-3"
      style={{ "--tilt": `${tilt}deg` }}
    >
      {/* pin */}
      <div
        className="pin absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full"
        style={{ background: isUrgent ? "#C0392B" : "#8E5A3C" }}
        aria-hidden="true"
      />

      <div className="flex items-start justify-between gap-2">
        <h3 className="font-display text-lg leading-snug text-ink pr-2">{notice.title}</h3>
        {isUrgent && (
          <span className="shrink-0 bg-urgent text-white text-[11px] font-bold tracking-wide uppercase px-2 py-1 rounded-sm">
            Urgent
          </span>
        )}
      </div>

      {notice.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={notice.image}
          alt=""
          className="w-full h-36 object-cover rounded-sm border border-cork/30"
        />
      )}

      <p className="font-body text-sm text-slate whitespace-pre-wrap line-clamp-5">
        {notice.body}
      </p>

      <div className="flex items-center gap-2 flex-wrap mt-auto pt-2 border-t border-cork/20">
        <span
          className={`text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full border ${CATEGORY_STYLES[notice.category] || CATEGORY_STYLES.General}`}
        >
          {notice.category}
        </span>
        <span className="text-xs text-slate/80 ml-auto font-body">
          {formatDate(notice.publishDate)}
        </span>
      </div>

      {error && <p className="text-xs text-urgent">{error}</p>}

      <div className="flex gap-2 pt-1">
        <button
          onClick={() => router.push(`/notices/${notice.id}/edit`)}
          className="flex-1 text-sm font-medium border border-ink/20 text-ink rounded-sm py-1.5 hover:bg-ink/5 transition"
        >
          Edit
        </button>
        {!confirming ? (
          <button
            onClick={() => setConfirming(true)}
            className="flex-1 text-sm font-medium border border-urgent/40 text-urgent rounded-sm py-1.5 hover:bg-urgent/10 transition"
          >
            Delete
          </button>
        ) : (
          <div className="flex-1 flex gap-1">
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="flex-1 text-sm font-semibold bg-urgent text-white rounded-sm py-1.5 hover:bg-urgent/90 transition disabled:opacity-60"
            >
              {deleting ? "Deleting…" : "Confirm"}
            </button>
            <button
              onClick={() => setConfirming(false)}
              disabled={deleting}
              className="flex-1 text-sm font-medium border border-ink/20 rounded-sm py-1.5 hover:bg-ink/5 transition"
            >
              Cancel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
