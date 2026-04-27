import { NextResponse } from "next/server";

// POST → create new session (just returns data)
export async function POST(req: Request) {
  const body = await req.json();

  return NextResponse.json({
    sessionId: Date.now().toString(),
    notes: body.notes,
    selectedDoctor: body.selectedDoctor,
    createdOn: new Date().toString(),
  });
}

// GET → fetch session details for medical-agent page
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const sessionId = searchParams.get("sessionId");

  return NextResponse.json({
    sessionId: sessionId,
    notes: "Demo consultation",
    selectedDoctor: {
      id: 1,
      specialist: "General Physician",
      description: "Basic health consultation",
      image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
    },
    createdOn: new Date().toString(),
  });
}