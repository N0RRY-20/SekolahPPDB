import { 
  type User, 
  type InsertUser, 
  type Registration, 
  type InsertRegistration,
  type TestResult,
  type InsertTestResult,
  users,
  registrations,
  testResults,
  type RegistrationStatus
} from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

function generateRegistrationNumber(): string {
  const year = new Date().getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `PSB-${year}-${random}`;
}

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getRegistration(id: string): Promise<Registration | undefined>;
  getRegistrationByNumber(registrationNumber: string): Promise<Registration | undefined>;
  getRegistrationByUserId(userId: string): Promise<Registration | undefined>;
  getAllRegistrations(): Promise<Registration[]>;
  createRegistration(registration: InsertRegistration, userId?: string): Promise<Registration>;
  updateRegistrationStatus(id: string, status: RegistrationStatus): Promise<Registration | undefined>;
  updateRegistration(id: string, data: Partial<Registration>): Promise<Registration | undefined>;
  
  getTestResult(registrationId: string): Promise<TestResult | undefined>;
  createTestResult(result: InsertTestResult): Promise<TestResult>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values({
      ...insertUser,
      role: "student",
    }).returning();
    return user;
  }

  async getRegistration(id: string): Promise<Registration | undefined> {
    const [registration] = await db.select().from(registrations).where(eq(registrations.id, id));
    return registration;
  }

  async getRegistrationByNumber(registrationNumber: string): Promise<Registration | undefined> {
    const [registration] = await db.select().from(registrations).where(eq(registrations.registrationNumber, registrationNumber));
    return registration;
  }

  async getRegistrationByUserId(userId: string): Promise<Registration | undefined> {
    const [registration] = await db.select().from(registrations).where(eq(registrations.userId, userId));
    return registration;
  }

  async getAllRegistrations(): Promise<Registration[]> {
    return db.select().from(registrations);
  }

  async createRegistration(insertRegistration: InsertRegistration, userId?: string): Promise<Registration> {
    const registrationNumber = generateRegistrationNumber();
    const now = new Date().toISOString();
    
    const [registration] = await db.insert(registrations).values({
      ...insertRegistration,
      registrationNumber,
      userId,
      status: "daftar",
      batch: 1,
      statusDates: { daftar: now },
      documents: {},
    }).returning();
    
    return registration;
  }

  async updateRegistrationStatus(id: string, status: RegistrationStatus): Promise<Registration | undefined> {
    const existing = await this.getRegistration(id);
    if (!existing) return undefined;

    const now = new Date().toISOString();
    const statusDates = { ...(existing.statusDates || {}), [status]: now };

    const [updated] = await db.update(registrations)
      .set({ status, statusDates, updatedAt: new Date() })
      .where(eq(registrations.id, id))
      .returning();
    
    return updated;
  }

  async updateRegistration(id: string, data: Partial<Registration>): Promise<Registration | undefined> {
    const [updated] = await db.update(registrations)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(registrations.id, id))
      .returning();
    
    return updated;
  }

  async getTestResult(registrationId: string): Promise<TestResult | undefined> {
    const [result] = await db.select().from(testResults).where(eq(testResults.registrationId, registrationId));
    return result;
  }

  async createTestResult(insertResult: InsertTestResult): Promise<TestResult> {
    const correctAnswers: Record<number, string> = {
      1: "5",
      2: "Imam Syafi'i",
      3: "Sempit",
      4: "4 rakaat",
      5: "3/4",
    };

    let correct = 0;
    const answers = insertResult.answers as Record<number, string>;
    Object.entries(answers).forEach(([qId, answer]) => {
      if (correctAnswers[parseInt(qId)] === answer) {
        correct++;
      }
    });

    const score = Math.round((correct / insertResult.totalQuestions) * 100);
    
    let recommendedProgram = "reguler";
    if (score >= 80) {
      recommendedProgram = "tahfidz";
    } else if (score >= 60) {
      recommendedProgram = "kitab";
    }

    const [result] = await db.insert(testResults).values({
      ...insertResult,
      score,
      correctAnswers: correct,
      recommendedProgram,
    }).returning();

    await db.update(registrations)
      .set({ 
        testScore: score, 
        recommendedProgram,
        updatedAt: new Date() 
      })
      .where(eq(registrations.id, insertResult.registrationId));

    return result;
  }
}

export const storage = new DatabaseStorage();
