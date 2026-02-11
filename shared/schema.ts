import { pgTable, text, serial, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const inquiries = pgTable("inquiries", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  phoneVerified: boolean("phone_verified").default(false),
  inquiryType: text("inquiry_type").notNull(), // 'buying', 'selling', 'general'
  message: text("message").notNull(),
  // Property details (for sellers)
  propertyAddress: text("property_address"),
  propertyCity: text("property_city"),
  propertyZip: text("property_zip"),
  propertyBeds: integer("property_beds"),
  propertyBaths: integer("property_baths"),
  propertySqft: integer("property_sqft"),
  propertyType: text("property_type"),
  propertyDescription: text("property_description"),
  propertyTimeline: text("property_timeline"),
  // Attached listing ID (if referencing an existing listing)
  attachedListingId: text("attached_listing_id"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
});

export const insertInquirySchema = createInsertSchema(inquiries).omit({
  id: true,
  createdAt: true,
});

export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Inquiry = typeof inquiries.$inferSelect;
export type InsertInquiry = z.infer<typeof insertInquirySchema>;
