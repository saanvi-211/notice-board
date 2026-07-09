const CATEGORIES = ["Exam", "Event", "General"];
const PRIORITIES = ["Normal", "Urgent"];

// Runs on the server, inside the API routes. Returns { valid, errors, data }.
// `data` holds the cleaned/typed values ready to hand to Prisma.
export function validateNotice(body) {
  const errors = {};
  const title = typeof body.title === "string" ? body.title.trim() : "";
  const noticeBody = typeof body.body === "string" ? body.body.trim() : "";
  const category = body.category;
  const priority = body.priority;
  const publishDateRaw = body.publishDate;
  const image = typeof body.image === "string" ? body.image.trim() : "";

  if (!title) errors.title = "Title is required.";
  if (!noticeBody) errors.body = "Body is required.";
  if (!CATEGORIES.includes(category)) {
    errors.category = `Category must be one of: ${CATEGORIES.join(", ")}.`;
  }
  if (!PRIORITIES.includes(priority)) {
    errors.priority = `Priority must be one of: ${PRIORITIES.join(", ")}.`;
  }

  let publishDate = null;
  if (!publishDateRaw) {
    errors.publishDate = "Publish date is required.";
  } else {
    const parsed = new Date(publishDateRaw);
    if (Number.isNaN(parsed.getTime())) {
      errors.publishDate = "Publish date must be a valid date.";
    } else {
      publishDate = parsed;
    }
  }

  // Very light sanity check on the optional image URL, since it is
  // rendered back with <img src=...> — reject anything that isn't a
  // plausible http(s) URL rather than trusting the input blindly.
  if (image && !/^https?:\/\/.+/i.test(image)) {
    errors.image = "Image must be a valid http(s) URL.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    data: {
      title,
      body: noticeBody,
      category,
      priority,
      publishDate,
      image: image || null,
    },
  };
}
