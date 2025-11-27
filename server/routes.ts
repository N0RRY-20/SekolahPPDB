import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertRegistrationSchema, insertUserSchema, insertTestResultSchema, type RegistrationStatus } from "@shared/schema";
import { z } from "zod";
import bcrypt from "bcryptjs";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // Auth routes
  app.post("/api/auth/register", async (req, res) => {
    try {
      const parsed = insertUserSchema.extend({
        password: z.string().min(8, "Password minimal 8 karakter"),
      }).safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
      }

      const existingUser = await storage.getUserByEmail(parsed.data.email);
      if (existingUser) {
        return res.status(400).json({ error: "Email sudah terdaftar" });
      }

      const hashedPassword = await bcrypt.hash(parsed.data.password, 10);
      const user = await storage.createUser({
        ...parsed.data,
        password: hashedPassword,
      });

      const { password: _, ...userWithoutPassword } = user;
      req.session.userId = user.id;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Register error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        return res.status(400).json({ error: "Email dan password wajib diisi" });
      }

      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Email atau password salah" });
      }

      const isValidPassword = await bcrypt.compare(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Email atau password salah" });
      }

      const { password: _, ...userWithoutPassword } = user;
      req.session.userId = user.id;
      res.json(userWithoutPassword);
    } catch (error) {
      console.error("Login error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ error: "Gagal logout" });
      }
      res.json({ message: "Berhasil logout" });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (!req.session.userId) {
      return res.status(401).json({ error: "Belum login" });
    }

    const user = await storage.getUser(req.session.userId);
    if (!user) {
      return res.status(401).json({ error: "User tidak ditemukan" });
    }

    const { password: _, ...userWithoutPassword } = user;
    res.json(userWithoutPassword);
  });

  // Registration routes
  app.get("/api/registrations", async (req, res) => {
    try {
      const registrations = await storage.getAllRegistrations();
      res.json(registrations);
    } catch (error) {
      console.error("Get registrations error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.get("/api/registrations/:id", async (req, res) => {
    try {
      const registration = await storage.getRegistration(req.params.id);
      if (!registration) {
        return res.status(404).json({ error: "Pendaftaran tidak ditemukan" });
      }
      res.json(registration);
    } catch (error) {
      console.error("Get registration error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.get("/api/registrations/number/:number", async (req, res) => {
    try {
      const registration = await storage.getRegistrationByNumber(req.params.number);
      if (!registration) {
        return res.status(404).json({ error: "Pendaftaran tidak ditemukan" });
      }
      res.json(registration);
    } catch (error) {
      console.error("Get registration by number error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.get("/api/my-registration", async (req, res) => {
    try {
      if (!req.session.userId) {
        return res.status(401).json({ error: "Belum login" });
      }

      const registration = await storage.getRegistrationByUserId(req.session.userId);
      if (!registration) {
        return res.status(404).json({ error: "Belum ada pendaftaran" });
      }
      res.json(registration);
    } catch (error) {
      console.error("Get my registration error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.post("/api/registrations", async (req, res) => {
    try {
      const parsed = insertRegistrationSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
      }

      const userId = req.session.userId;
      const registration = await storage.createRegistration(parsed.data, userId);
      res.status(201).json(registration);
    } catch (error) {
      console.error("Create registration error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.patch("/api/registrations/:id/status", async (req, res) => {
    try {
      const { status } = req.body as { status: RegistrationStatus };
      
      if (!status) {
        return res.status(400).json({ error: "Status wajib diisi" });
      }

      const validStatuses: RegistrationStatus[] = ["daftar", "verifikasi", "jadwal_tes", "hasil_tes", "diterima", "ditolak"];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ error: "Status tidak valid" });
      }

      const updated = await storage.updateRegistrationStatus(req.params.id, status);
      if (!updated) {
        return res.status(404).json({ error: "Pendaftaran tidak ditemukan" });
      }

      res.json(updated);
    } catch (error) {
      console.error("Update status error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.patch("/api/registrations/:id", async (req, res) => {
    try {
      const updated = await storage.updateRegistration(req.params.id, req.body);
      if (!updated) {
        return res.status(404).json({ error: "Pendaftaran tidak ditemukan" });
      }
      res.json(updated);
    } catch (error) {
      console.error("Update registration error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  // Test results routes
  app.post("/api/test-results", async (req, res) => {
    try {
      const parsed = insertTestResultSchema.safeParse(req.body);

      if (!parsed.success) {
        return res.status(400).json({ error: parsed.error.errors[0].message });
      }

      const result = await storage.createTestResult(parsed.data);
      res.status(201).json(result);
    } catch (error) {
      console.error("Create test result error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  app.get("/api/test-results/:registrationId", async (req, res) => {
    try {
      const result = await storage.getTestResult(req.params.registrationId);
      if (!result) {
        return res.status(404).json({ error: "Hasil tes tidak ditemukan" });
      }
      res.json(result);
    } catch (error) {
      console.error("Get test result error:", error);
      res.status(500).json({ error: "Terjadi kesalahan server" });
    }
  });

  return httpServer;
}
