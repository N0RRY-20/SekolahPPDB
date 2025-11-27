import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: text("role").notNull().default("student"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  password: true,
  name: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type RegistrationStatus = 
  | "daftar"
  | "verifikasi"
  | "jadwal_tes"
  | "hasil_tes"
  | "diterima"
  | "ditolak";

export const registrations = pgTable("registrations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  registrationNumber: text("registration_number").notNull().unique(),
  userId: varchar("user_id").references(() => users.id),
  status: text("status").notNull().default("daftar"),
  batch: integer("batch").notNull().default(1),
  
  namaLengkap: text("nama_lengkap").notNull(),
  tempatLahir: text("tempat_lahir").notNull(),
  tanggalLahir: text("tanggal_lahir").notNull(),
  jenisKelamin: text("jenis_kelamin").notNull(),
  namaAyah: text("nama_ayah").notNull(),
  namaIbu: text("nama_ibu").notNull(),
  noTelpon: text("no_telpon").notNull(),
  email: text("email").notNull(),
  
  alamat: text("alamat").notNull(),
  kota: text("kota").notNull(),
  provinsi: text("provinsi").notNull(),
  kodePos: text("kode_pos").notNull(),
  
  asalSekolah: text("asal_sekolah").notNull(),
  tahunLulus: text("tahun_lulus").notNull(),
  nilaiRataRata: text("nilai_rata_rata").notNull(),
  programPilihan: text("program_pilihan").notNull(),
  alasanMendaftar: text("alasan_mendaftar"),
  
  documents: jsonb("documents").$type<Record<string, { filename: string; uploaded: boolean }>>(),
  
  testSchedule: timestamp("test_schedule"),
  testScore: integer("test_score"),
  recommendedProgram: text("recommended_program"),
  
  statusDates: jsonb("status_dates").$type<Record<string, string>>(),
  
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertRegistrationSchema = createInsertSchema(registrations).omit({
  id: true,
  registrationNumber: true,
  userId: true,
  status: true,
  batch: true,
  documents: true,
  testSchedule: true,
  testScore: true,
  recommendedProgram: true,
  statusDates: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertRegistration = z.infer<typeof insertRegistrationSchema>;
export type Registration = typeof registrations.$inferSelect;

export const testResults = pgTable("test_results", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  registrationId: varchar("registration_id").references(() => registrations.id).notNull(),
  answers: jsonb("answers").$type<Record<number, string>>().notNull(),
  score: integer("score"),
  totalQuestions: integer("total_questions").notNull(),
  correctAnswers: integer("correct_answers"),
  recommendedProgram: text("recommended_program"),
  completedAt: timestamp("completed_at").defaultNow(),
});

export const insertTestResultSchema = createInsertSchema(testResults).omit({
  id: true,
  score: true,
  correctAnswers: true,
  recommendedProgram: true,
  completedAt: true,
});

export type InsertTestResult = z.infer<typeof insertTestResultSchema>;
export type TestResult = typeof testResults.$inferSelect;
