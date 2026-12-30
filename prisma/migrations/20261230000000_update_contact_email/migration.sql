-- The client changed the public contact email. The admin login is unaffected.
ALTER TABLE "SiteSettings" ALTER COLUMN "contactEmail" SET DEFAULT 'inwolag9@gmail.com';

-- Only replace the old address, so an email edited in the admin panel is kept.
UPDATE "SiteSettings" SET "contactEmail" = 'inwolag9@gmail.com' WHERE "contactEmail" = 'admin@inwolag.org.np';
