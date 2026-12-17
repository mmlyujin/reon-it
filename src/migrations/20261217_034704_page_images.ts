import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" ADD COLUMN "home_image_id" integer;
  ALTER TABLE "site_settings" ADD COLUMN "business_hero_image_id" integer;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_home_image_id_media_id_fk" FOREIGN KEY ("home_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_business_hero_image_id_media_id_fk" FOREIGN KEY ("business_hero_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "site_settings_home_image_idx" ON "site_settings" USING btree ("home_image_id");
  CREATE INDEX "site_settings_business_hero_image_idx" ON "site_settings" USING btree ("business_hero_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_home_image_id_media_id_fk";
  
  ALTER TABLE "site_settings" DROP CONSTRAINT "site_settings_business_hero_image_id_media_id_fk";
  
  DROP INDEX "site_settings_home_image_idx";
  DROP INDEX "site_settings_business_hero_image_idx";
  ALTER TABLE "site_settings" DROP COLUMN "home_image_id";
  ALTER TABLE "site_settings" DROP COLUMN "business_hero_image_id";`)
}
