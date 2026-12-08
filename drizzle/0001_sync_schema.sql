CREATE TABLE "app_logs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"level" varchar(20) NOT NULL,
	"message" text NOT NULL,
	"context" jsonb,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "contact_messages" ADD COLUMN "last_client_activity_at" timestamp;--> statement-breakpoint
ALTER TABLE "contact_messages" ADD COLUMN "metadata" jsonb;--> statement-breakpoint
ALTER TABLE "invoices" ADD COLUMN "payment_method" varchar(50);--> statement-breakpoint
ALTER TABLE "invoices" ADD COLUMN "payment_reference" text;--> statement-breakpoint
ALTER TABLE "invoices" ADD COLUMN "payment_proof_url" text;--> statement-breakpoint
ALTER TABLE "invoices" ADD COLUMN "paid_at" timestamp;--> statement-breakpoint
ALTER TABLE "projects" ADD COLUMN "pack_name" varchar(100);