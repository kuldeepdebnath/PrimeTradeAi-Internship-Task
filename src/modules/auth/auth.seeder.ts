import bcrypt from "bcrypt";
import prisma from "../../config/database";
import { config } from "../../config/env";

async function seedAdmin() {
  const existing = await prisma.user.findUnique({
    where: { email: "admin@example.com" },
  });

  if (!existing) {
    const hashedPassword = await bcrypt.hash("Admin@123", 10);

    await prisma.user.create({
      data: {
        id: config.SADMIN_ID!,
        first_name: "Admin",
        last_name: "User",
        email: "admin@example.com",
        phone: BigInt(9999999999),
        password: hashedPassword,
        is_email_verified: true,
      },
    });

    console.log("✅ Admin user seeded");
  } else {
    console.log("⚡ Admin already exists");
  }
}

seedAdmin()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
