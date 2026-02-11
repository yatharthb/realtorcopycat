import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

// In-memory store for verification codes (in production, use Redis or a proper OTP service)
const verificationCodes = new Map<string, { code: string; expires: number }>();

function generateOTP(): string {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Create message (legacy contact form)
  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Send verification code
  app.post(api.verify.send.path, async (req, res) => {
    try {
      const { phone } = api.verify.send.input.parse(req.body);
      const code = generateOTP();
      // Store code with 5-minute expiration
      verificationCodes.set(phone, {
        code,
        expires: Date.now() + 5 * 60 * 1000,
      });
      // In production, send via Twilio/SMS service
      console.log(`[OTP] Verification code for ${phone}: ${code}`);
      res.json({
        success: true,
        message: "Verification code sent. Check your phone.",
        // Include code in development for testing
        ...(process.env.NODE_ENV === "development" ? { _devCode: code } : {}),
      });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Confirm verification code
  app.post(api.verify.confirm.path, async (req, res) => {
    try {
      const { phone, code } = api.verify.confirm.input.parse(req.body);
      const stored = verificationCodes.get(phone);

      if (!stored) {
        return res.status(400).json({
          verified: false,
          message: "No verification code found. Please request a new one.",
        });
      }

      if (Date.now() > stored.expires) {
        verificationCodes.delete(phone);
        return res.status(400).json({
          verified: false,
          message: "Verification code has expired. Please request a new one.",
        });
      }

      if (stored.code !== code) {
        return res.status(400).json({
          verified: false,
          message: "Invalid verification code. Please try again.",
        });
      }

      verificationCodes.delete(phone);
      res.json({ verified: true, message: "Phone number verified successfully." });
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  // Create inquiry
  app.post(api.inquiries.create.path, async (req, res) => {
    try {
      const input = api.inquiries.create.input.parse(req.body);
      const inquiry = await storage.createInquiry(input);
      res.status(201).json(inquiry);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
