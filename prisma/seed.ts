import { PrismaClient } from "@prisma/client";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@example.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";

// Use unique ids to avoid conflict with existing categories from other projects
const categories = [
  { id: "ecom-uncategorized", name: "Uncategorized", slug: "uncategorized" },
  { id: "ecom-featured", name: "Featured", slug: "featured" },
];

async function main() {
  const adminPasswordHash = await hash(ADMIN_PASSWORD, 12);
  await prisma.user.upsert({
    where: { email: ADMIN_EMAIL },
    update: { passwordHash: adminPasswordHash, role: "ADMIN", emailVerified: new Date() },
    create: {
      email: ADMIN_EMAIL,
      passwordHash: adminPasswordHash,
      name: "Admin",
      role: "ADMIN",
      emailVerified: new Date(),
    },
  });
  console.log("Seeded admin user:", ADMIN_EMAIL, "| Password:", ADMIN_PASSWORD);

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: {},
      create: cat,
    });
  }
  console.log("Seeded categories");

  await prisma.coupon.upsert({
    where: { code: "WELCOME10" },
    update: {},
    create: {
      code: "WELCOME10",
      type: "PERCENT",
      value: 10,
      minOrderCents: null,
      expiresAt: null,
    },
  });
  await prisma.coupon.upsert({
    where: { code: "SAVE5" },
    update: {},
    create: {
      code: "SAVE5",
      type: "FIXED",
      value: 500,
      minOrderCents: 3000,
      expiresAt: null,
    },
  });
  console.log("Seeded coupons: WELCOME10, SAVE5");

  // Blog categories and sample post (skip if blog tables don't exist yet)
  try {
    const blogCatIds = ["blogcat-1", "blogcat-2", "blogcat-3"];
    await prisma.blogCategory.upsert({
      where: { id: blogCatIds[0] },
      update: {},
      create: { id: blogCatIds[0], name: "News", slug: "news" },
    });
    await prisma.blogCategory.upsert({
      where: { id: blogCatIds[1] },
      update: {},
      create: { id: blogCatIds[1], name: "Tips", slug: "tips" },
    });
    await prisma.blogCategory.upsert({
      where: { id: blogCatIds[2] },
      update: {},
      create: { id: blogCatIds[2], name: "Updates", slug: "updates" },
    });
    const samplePost = {
      slug: "welcome-to-our-store",
      title: "Welcome to Our Store",
      excerpt: "Thank you for visiting. We're excited to have you here. Browse our products and discover what we have to offer.",
      body: `<p>Welcome to our online store. We're glad you're here.</p>
<p>Browse our products, create an account to track orders, and don't hesitate to reach out if you have any questions.</p>
<p>Happy shopping!</p>`,
      image: "/images/placeholder.svg",
      authorName: "Store",
      categoryId: blogCatIds[0],
      publishedAt: new Date(),
    };
    await prisma.blogPost.upsert({
      where: { slug: samplePost.slug },
      update: { body: samplePost.body } as any,
      create: { ...samplePost, body: samplePost.body },
    });
    console.log("Seeded blog categories and sample post");
  } catch (e: unknown) {
    const err = e as { code?: string; meta?: { modelName?: string } };
    if (err?.code === "P2021" && err?.meta?.modelName === "BlogCategory") {
      console.log(
        "Blog tables not found — run prisma/apply-blog-manually.sql in Supabase SQL Editor, then run 'npx prisma db seed' again to seed blog data."
      );
    } else {
      throw e;
    }
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
