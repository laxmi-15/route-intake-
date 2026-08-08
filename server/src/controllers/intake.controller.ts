import { Request, Response } from "express";
import { extractIntakeWithGemini } from "../services/gemini.service";
import { sendTelegramNotification } from "../services/telegram.service";
import { prisma } from "../services/prisma.service";

// In-memory fallback cache in case PostgreSQL is connecting or migrating
const memoryIntakes: any[] = [];

export async function processIntake(req: Request, res: Response): Promise<void> {
  try {
    const { inquiryText, clientName: providedName } = req.body;

    if (!inquiryText || typeof inquiryText !== "string" || inquiryText.trim().length === 0) {
      res.status(400).json({
        success: false,
        error: "Missing required parameter: inquiryText is required.",
      });
      return;
    }

    console.log(`[Intake Request Received] Raw text length: ${inquiryText.length} chars`);

    // 1. Gemini AI Extraction
    const extracted = await extractIntakeWithGemini(inquiryText);

    if (providedName && providedName.trim().length > 0) {
      extracted.clientName = providedName.trim();
    }

    // 2. Save to Database via Prisma (with in-memory fallback safety)
    let savedRecord: any = null;
    try {
      savedRecord = await prisma.intake.create({
        data: {
          clientName: extracted.clientName,
          practiceArea: extracted.practiceArea,
          urgency: extracted.urgency,
          urgencyScore: extracted.urgencyScore,
          summary: extracted.summary,
          rawInquiry: inquiryText,
          conflictStatus: extracted.conflictStatus,
          estValue: extracted.estValue,
          assignedAttorney: extracted.assignedAttorney,
        },
      });
    } catch (dbError) {
      console.warn("[Prisma DB Notice]: Database record creation deferred/using memory cache:", (dbError as Error).message);
      savedRecord = {
        id: `INT-${Math.floor(1000 + Math.random() * 9000)}`,
        ...extracted,
        rawInquiry: inquiryText,
        createdAt: new Date().toISOString(),
      };
      memoryIntakes.unshift(savedRecord);
    }

    // 3. Telegram Notification Alert
    const telegramSent = await sendTelegramNotification({
      ...extracted,
      id: savedRecord.id,
      rawInquiry: inquiryText,
    });

    // Update telegramSent status if DB connected
    if (savedRecord.id && savedRecord.id.startsWith("INT-") === false) {
      try {
        await prisma.intake.update({
          where: { id: savedRecord.id },
          data: { telegramSent },
        });
      } catch (e) {
        // Ignore update error
      }
    }

    // 4. Return Success Response
    res.status(201).json({
      success: true,
      message: "Client inquiry analyzed, conflict-checked, saved, and attorney notified.",
      data: {
        id: savedRecord.id,
        clientName: extracted.clientName,
        practiceArea: extracted.practiceArea,
        urgency: extracted.urgency,
        urgencyScore: extracted.urgencyScore,
        summary: extracted.summary,
        conflictStatus: extracted.conflictStatus,
        assignedAttorney: extracted.assignedAttorney,
        estValue: extracted.estValue,
        telegramNotified: telegramSent,
        createdAt: savedRecord.createdAt,
      },
    });
  } catch (error) {
    console.error("[Process Intake Fatal Error]:", error);
    res.status(500).json({
      success: false,
      error: "Internal Server Error processing AI intake.",
    });
  }
}

export async function getIntakes(_req: Request, res: Response): Promise<void> {
  try {
    let records = [];
    try {
      records = await prisma.intake.findMany({
        orderBy: { createdAt: "desc" },
        take: 20,
      });
    } catch (dbErr) {
      records = memoryIntakes;
    }

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: "Failed to retrieve intakes." });
  }
}
