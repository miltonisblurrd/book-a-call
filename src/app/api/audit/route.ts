import { sendAuditEmail } from "@/lib/email";
import { NextResponse } from "next/server";
import { z } from "zod";

const auditSchema = z.object({
  name: z.string().min(1),
  company: z.string().min(1),
  website: z.string().min(1),
  email: z.string().email(),
  frustration: z.string().optional(),
});

function normalizeWebsite(value: string) {
  const trimmed = value.trim();
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = auditSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the form and try again." },
        { status: 400 }
      );
    }

    const website = normalizeWebsite(parsed.data.website);
    try {
      new URL(website);
    } catch {
      return NextResponse.json(
        { error: "Please enter a valid website URL." },
        { status: 400 }
      );
    }

    await sendAuditEmail({ ...parsed.data, website });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Audit request failed:", error);
    return NextResponse.json(
      { error: "Could not submit the audit request. Please try again." },
      { status: 500 }
    );
  }
}
