import { sql, type MigrateDownArgs, type MigrateUpArgs } from '@payloadcms/db-postgres'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
    CREATE TABLE "contact_rate_limits" (
      "client_hash" text PRIMARY KEY NOT NULL,
      "window_start" timestamp(3) with time zone NOT NULL,
      "request_count" integer DEFAULT 1 NOT NULL,
      CONSTRAINT "contact_rate_limits_count_positive" CHECK ("request_count" > 0)
    );
    CREATE INDEX "contact_rate_limits_window_start_idx" ON "contact_rate_limits" USING btree ("window_start");
  `)
}

export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`DROP TABLE "contact_rate_limits";`)
}
