import fs from "fs";
import path from "path";
import csv from "csv-parser";
import Prisma from "../src/config/database"

const prisma = Prisma;

function normalizeRow(row: Record<string, any>): Record<string, any> {
  const normalized: Record<string, any> = {};

  for (const [key, value] of Object.entries(row)) {
    if (value === null || value === undefined) {
      normalized[key] = null;
      continue;
    }

    const trimmed = String(value).trim();
    const lower = String(value).toLowerCase().trim();

    if (lower === "true" || lower === "false") {
      normalized[key] = lower === "true";
    } else if (key === "conversion_factor") {
      normalized[key] = parseFloat(trimmed); // <--- FIX APPLIED HERE
    } else if (key === "schema") {
      try {
        normalized[key] = JSON.parse(value);
      } catch {
        normalized[key] = value;
      }
    } else {
      normalized[key] = value;
    }
  }

  return normalized;
}

async function seed(modelName: string, filePath: string) {
  const results: any[] = [];
  const batchSize = 500;

  // @ts-ignore
  const model = prisma[modelName];

  if (!model) {
    throw new Error(`❌ Model '${modelName}' not found in Prisma Client`);
  }

  console.log(`🗑️ Clearing table '${modelName}' before seeding...`);
  await model.deleteMany();

  return new Promise<void>((resolve, reject) => {
    const stream = fs.createReadStream(filePath).pipe(csv());

    stream.on("data", async (row: any) => {
      results.push(normalizeRow(row));

      console.log("[Result Array]", results);

      if (results.length >= batchSize) {
        stream.pause();
        try {
          await model.createMany({
            data: results,
            skipDuplicates: true,
          });
          results.length = 0;
          stream.resume();
        } catch (err) {
          reject(err);
        }
      }
    });

    stream.on("end", async () => {
      if (results.length > 0) {
        await model.createMany({
          data: results,
          skipDuplicates: true,
        });
      }
      stream.destroy();
      console.log(`✅ Seeding for '${modelName}' completed`);
      resolve();
    });

    stream.on("error", (err: any) => {
      stream.destroy();
      reject(err);
    });
  });
}

async function main() {
  const modelName = process.argv[2];
  const csvFile = process.argv[3];

  if (!modelName || !csvFile) {
    console.error(
      "Usage: npx ts-node script/seed-csv.ts <modelName> <csvFile>"
      //npx ts-node scripts/seed-csv.ts rolePermission ./data/seeders-role_permission.csv
    );
    process.exit(1);
  }

  const filePath = path.resolve(csvFile);

  try {
    await seed(modelName, filePath);
  } catch (err) {
    console.error("❌ Error seeding CSV:", err);
  } finally {
    await prisma.$disconnect();
  }
}

main();
