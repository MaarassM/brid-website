import { NextRequest, NextResponse } from "next/server";
import { sendCareerEmail } from "@/lib/email";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const phone = formData.get("phone") as string | null;
    const position = formData.get("position") as string;
    const message = (formData.get("message") as string) || "";
    const cvFile = formData.get("cv") as File | null;

    if (!name || !email || !position) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    let cv: { filename: string; content: Buffer } | undefined;
    if (cvFile && cvFile.size > 0) {
      const maxSize = 5 * 1024 * 1024; // 5MB
      if (cvFile.size > maxSize) {
        return NextResponse.json({ error: "File too large (max 5MB)" }, { status: 400 });
      }

      const allowedTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ];
      if (!allowedTypes.includes(cvFile.type)) {
        return NextResponse.json({ error: "Invalid file type" }, { status: 400 });
      }

      const bytes = await cvFile.arrayBuffer();
      cv = {
        filename: cvFile.name,
        content: Buffer.from(bytes),
      };
    }

    await sendCareerEmail({
      name,
      email,
      phone: phone || undefined,
      position,
      message,
      cv,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Career form error:", error);
    return NextResponse.json({ error: "Failed to send" }, { status: 500 });
  }
}
