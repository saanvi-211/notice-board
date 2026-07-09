const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.notice.createMany({
    data: [
      {
        title: "Mid-semester exams begin Monday",
        body: "Hall tickets will be available on the student portal from Friday 6 PM. Bring a valid ID card to every exam.",
        category: "Exam",
        priority: "Urgent",
        publishDate: new Date(),
      },
      {
        title: "Annual cultural fest — registrations open",
        body: "Register your team for dance, music and drama events before the 20th. Limited slots per category.",
        category: "Event",
        priority: "Normal",
        publishDate: new Date(),
      },
      {
        title: "Library timings extended for exam week",
        body: "The central library will remain open until midnight from next week to support exam preparation.",
        category: "General",
        priority: "Normal",
        publishDate: new Date(),
      },
    ],
  });
  console.log("Seeded 3 notices.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
