import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const { notes } = await req.json();
  const input = notes?.toLowerCase() || "";

  const doctors = [
    {
      id: 1,
      specialist: "General Physician",
      description: "Basic health consultation",
      image: "https://cdn-icons-png.flaticon.com/512/3774/3774299.png",
      agentPrompt: "General doctor"
    },
    {
      id: 2,
      specialist: "Cardiologist",
      description: "Heart specialist",
      image: "https://cdn-icons-png.flaticon.com/512/387/387561.png",
      agentPrompt: "Heart specialist"
    },
    {
      id: 3,
      specialist: "Dermatologist",
      description: "Skin specialist",
      image: "https://cdn-icons-png.flaticon.com/512/2922/2922510.png",
      agentPrompt: "Skin specialist"
    }
  ];

  let result = [doctors[0]];

  if (input.includes("heart") || input.includes("chest")) {
    result.push(doctors[1]);
  }
  if (input.includes("skin")) {
    result.push(doctors[2]);
  }

  return NextResponse.json({
    suggested_doctors: result
  });
}