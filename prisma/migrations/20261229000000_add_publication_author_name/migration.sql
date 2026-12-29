-- AlterTable
-- IF NOT EXISTS: databases kept in step with `prisma db push` may already have this column.
ALTER TABLE "Publication" ADD COLUMN IF NOT EXISTS "authorName" TEXT;
ALTER TABLE "Publication" ALTER COLUMN "authorId" DROP NOT NULL;
-- DropForeignKey
ALTER TABLE "Publication" DROP CONSTRAINT "Publication_authorId_fkey";

-- AlterTable
ALTER TABLE "BlogSettings" ALTER COLUMN "seoTitle" SET DEFAULT 'News & Publications | INWOLAG',
ALTER COLUMN "seoDescription" SET DEFAULT 'Research, publications, and updates from Indigenous Women Legal Awareness Group (INWOLAG).';

-- AlterTable
ALTER TABLE "SiteSettings" ALTER COLUMN "siteName" SET DEFAULT 'INWOLAG',
ALTER COLUMN "siteDescription" SET DEFAULT 'Indigenous Women Legal Awareness Group (INWOLAG) advances Indigenous women''s rights, access to justice, collective rights, gender-just climate action, and evidence-based advocacy in Nepal.',
ALTER COLUMN "contactEmail" SET DEFAULT 'admin@inwolag.org.np';

-- AddForeignKey
ALTER TABLE "Publication" ADD CONSTRAINT "Publication_authorId_fkey" FOREIGN KEY ("authorId") REFERENCES "User"("id") ON DELETE SET NULL ON UPDATE CASCADE;

