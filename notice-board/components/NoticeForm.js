import { useState } from "react";
import { useRouter } from "next/router";

const CATEGORIES = ["Exam", "Event", "General"];
const PRIORITIES = ["Normal", "Urgent"];

function toInputDate(value) {
  if (!value) return "";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

export default function NoticeForm({ initialNotice, noticeId }) {
  const router = useRouter();
  const isEditing = Boolean(noticeId);

  const [values, setValues] = useState({
    title: initialNotice?.title || "",
    body: initialNotice?.body || "",
    category: initialNotice?.category || "General",
    priority: initialNotice?.priority || "Normal",
    publishDate: toInputDate(initialNotice?.publishDate) || toInputDate(new Date()),
    image: initialNotice?.image || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  function update(field, value) {
    setValues((v) => ({ ...v, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setFormError("");
    setErrors({});

    try {
      const res = await fetch(
        isEditing ? `/api/notices/${noticeId}` : "/api/notices",
        {
          method: isEditing ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(values),
        }
      );

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.fields) setErrors(data.fields);
        setFormError(data.error || "Something went wrong. Please check the form.");
        setSubmitting(false);
        return;
      }

      router.push("/");
    } catch (err) {
      setFormError("Network error — please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5 max-w-xl">
      <div>
        <label className="block text-sm font-semibold text-ink mb-1">Title</label>
        <input
          type="text"
          value={values.title}
          onChange={(e) => update("title", e.target.value)}
          className="w-full border border-ink/20 rounded-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-event"
          placeholder="e.g. Mid-semester exam schedule released"
        />
        {errors.title && <p className="text-xs text-urgent mt-1">{errors.title}</p>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-1">Body</label>
        <textarea
          value={values.body}
          onChange={(e) => update("body", e.target.value)}
          rows={5}
          className="w-full border border-ink/20 rounded-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-event"
          placeholder="Full details of the notice…"
        />
        {errors.body && <p className="text-xs text-urgent mt-1">{errors.body}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-ink mb-1">Category</label>
          <select
            value={values.category}
            onChange={(e) => update("category", e.target.value)}
            className="w-full border border-ink/20 rounded-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-event"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && <p className="text-xs text-urgent mt-1">{errors.category}</p>}
        </div>

        <div>
          <label className="block text-sm font-semibold text-ink mb-1">Priority</label>
          <select
            value={values.priority}
            onChange={(e) => update("priority", e.target.value)}
            className="w-full border border-ink/20 rounded-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-event"
          >
            {PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
          {errors.priority && <p className="text-xs text-urgent mt-1">{errors.priority}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-1">Publish date</label>
        <input
          type="date"
          value={values.publishDate}
          onChange={(e) => update("publishDate", e.target.value)}
          className="w-full sm:w-56 border border-ink/20 rounded-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-event"
        />
        {errors.publishDate && <p className="text-xs text-urgent mt-1">{errors.publishDate}</p>}
      </div>

      <div>
        <label className="block text-sm font-semibold text-ink mb-1">
          Image URL <span className="font-normal text-slate">(optional)</span>
        </label>
        <input
          type="text"
          value={values.image}
          onChange={(e) => update("image", e.target.value)}
          className="w-full border border-ink/20 rounded-sm px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-event"
          placeholder="https://example.com/poster.jpg"
        />
        {errors.image && <p className="text-xs text-urgent mt-1">{errors.image}</p>}
      </div>

      {formError && (
        <p className="text-sm text-urgent bg-urgent/10 border border-urgent/30 rounded-sm px-3 py-2">
          {formError}
        </p>
      )}

      <div className="flex gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-ink text-board font-semibold px-5 py-2.5 rounded-sm hover:bg-ink/90 transition disabled:opacity-60"
        >
          {submitting ? "Saving…" : isEditing ? "Save changes" : "Post notice"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="px-5 py-2.5 rounded-sm border border-ink/20 text-ink hover:bg-ink/5 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
