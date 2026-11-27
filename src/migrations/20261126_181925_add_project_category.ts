import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "category" varchar;
  ALTER TABLE "_projects_v" ADD COLUMN "version_category" varchar;
  CREATE INDEX "projects_category_idx" ON "projects" USING btree ("category");
  CREATE INDEX "_projects_v_version_version_category_idx" ON "_projects_v" USING btree ("version_category");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP INDEX "projects_category_idx";
  DROP INDEX "_projects_v_version_version_category_idx";
  ALTER TABLE "projects" DROP COLUMN "category";
  ALTER TABLE "_projects_v" DROP COLUMN "version_category";`)
}
