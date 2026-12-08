import { connectDatabase } from "@/server/db/connect";

async function main() {
  const status = await connectDatabase();
  console.log("Digital In App database seed complete. Mode:", status.mode);
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
