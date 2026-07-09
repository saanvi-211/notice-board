import { prisma } from "../../../lib/prisma";
import { validateNotice } from "../../../lib/validateNotice";

export default async function handler(req, res) {
  if (req.method === "GET") {
    try {
      const notices = await prisma.notice.findMany({
        // Urgent-first ordering happens here, in the database query.
        // Priority is declared in schema.prisma as enum Priority { Normal Urgent },
        // so MySQL's native ENUM type orders Urgent (2nd) above Normal (1st)
        // when sorted descending — regardless of publishDate.
        orderBy: [{ priority: "desc" }, { publishDate: "desc" }],
      });
      return res.status(200).json(notices);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to fetch notices." });
    }
  }

  if (req.method === "POST") {
    const { valid, errors, data } = validateNotice(req.body || {});
    if (!valid) {
      return res.status(400).json({ error: "Validation failed.", fields: errors });
    }
    try {
      const notice = await prisma.notice.create({ data });
      return res.status(201).json(notice);
    } catch (err) {
      console.error(err);
      return res.status(500).json({ error: "Failed to create notice." });
    }
  }

  res.setHeader("Allow", ["GET", "POST"]);
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
