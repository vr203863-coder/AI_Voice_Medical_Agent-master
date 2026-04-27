"use client";

import { Button } from "@/components/ui/button";
import axios from "axios";
import { Circle, PhoneCall, PhoneOff } from "lucide-react";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState, useRef } from "react";
import { Messages } from "openai/resources/chat/completions.mjs";
import { toast } from "sonner";

export type doctorAgent = {
  id: number;
  specialist: string;
  description: string;
  image: string;
  agentPrompt: string;
};

type SessionDetail = {
  id: number;
  notes: string;
  sessionId: string;
  report: JSON;
  selectedDoctor: doctorAgent;
  createdOn: string;
};

function MedicalVoiceAgent() {
  const { sessionId } = useParams();
  const [sessionDetail, setSessionDetail] = useState<SessionDetail>();
  const [callStarted, setCallStarted] = useState(false);

  const [transcripts, setTranscripts] = useState<
    { role: string; text: string }[]
  >([]);

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleCallStart = () => setCallStarted(true);

  // 🔥 NEW: Dynamic doctor response logic
  const handleUserInput = (text: string) => {
    const input = text.toLowerCase();

    let response =
      "I recommend monitoring your symptoms. If they persist, please visit a doctor.";

    if (input.includes("fever")) {
      response =
        "It seems like a fever. Take rest, stay hydrated, and use paracetamol if needed.";
    } else if (input.includes("cold") || input.includes("cough")) {
      response =
        "This looks like a common cold. Drink warm fluids and take rest.";
    } else if (input.includes("chest") || input.includes("heart")) {
      response =
        "Chest pain can be serious. I strongly recommend consulting a cardiologist immediately.";
    } else if (input.includes("skin") || input.includes("rash")) {
      response =
        "This appears to be a skin issue. Keep the area clean and avoid scratching.";
    } else if (input.includes("eye")) {
      response =
        "You may have an eye irritation. Avoid rubbing and consult an ophthalmologist.";
    }

    setTranscripts((prev) => [
      ...prev,
      { role: "user", text },
      { role: "assistant", text: response },
    ]);
  };

  // ✅ Start call (initial greeting only)
  const StartCall = () => {
    setLoading(true);
    handleCallStart();

    setTimeout(() => {
      setTranscripts([
        { role: "assistant", text: "Hello! Please describe your symptoms." },
      ]);
    }, 500);

    setLoading(false);
  };

  const endCall = async () => {
    setLoading(true);
    setCallStarted(false);
    toast.success("Your report is generated !");
    setLoading(false);
    router.replace("/dashboard/history");
  };

  useEffect(() => {
    if (sessionId) {
      GetSessionDetails();
    }
  }, [sessionId]);

  const GetSessionDetails = async () => {
    try {
      const result = await axios.get(
        "/api/session-chat?sessionId=" + sessionId
      );
      setSessionDetail(result.data);
    } catch (error) {
      console.error("Error fetching session details:", error);
    }
  };

  const doctor = sessionDetail?.selectedDoctor;

  return (
    <div className="p-0 bg-secondary w-full min-h-screen overflow-hidden">
      <div className="flex flex-col lg:flex-row w-full h-full">

        {/* LEFT */}
        <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-4">
          <div className="w-full max-w-sm aspect-[3/4] rounded-2xl overflow-hidden shadow-md border">
            <img
              src={
                doctor?.image ||
                "https://cdn-icons-png.flaticon.com/512/3774/3774299.png"
              }
              alt={doctor?.specialist}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT */}
        <div className="w-full lg:w-1/2 flex flex-col justify-between p-4 bg-gray-50">

          {/* STATUS */}
          <div className="flex items-center justify-between p-3 rounded-xl shadow-sm border">
            <div className="flex items-center gap-2">
              <Circle
                className={`h-3.5 w-3.5 ${
                  callStarted
                    ? "text-green-500 fill-green-500 animate-pulse"
                    : "text-red-500 fill-red-500"
                }`}
              />
              <span className="text-sm font-medium">
                {callStarted ? "Connected" : "Not Connected"}
              </span>
            </div>
          </div>

          {/* DOCTOR INFO */}
          <div className="mt-4">
            <h2 className="text-2xl font-semibold text-gray-800">
              {doctor?.specialist}
            </h2>
            <p className="text-gray-500 text-sm mt-1">
              {doctor?.description}
            </p>
            <p className="text-sm italic text-gray-400 mt-1">
              AI Medical Consultation Assistant
            </p>
          </div>

          {/* CHAT */}
          <div className="mt-4 flex flex-col gap-2 min-h-[200px]">
            {transcripts.map((msg, idx) => (
              <div
                key={idx}
                className={`text-sm px-4 py-2 rounded-full w-fit max-w-xs ${
                  msg.role === "assistant"
                    ? "self-start bg-green-100 text-green-800"
                    : "self-end bg-blue-100 text-blue-800"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* 🔥 INPUT BOX (NEW FEATURE) */}
          {callStarted && (
            <input
              type="text"
              placeholder="Type your symptoms and press Enter..."
              className="border p-2 w-full rounded-md mt-4"
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleUserInput(e.currentTarget.value);
                  e.currentTarget.value = "";
                }
              }}
            />
          )}

          {/* BUTTON */}
          <div className="mt-6">
            {!callStarted ? (
              <Button onClick={StartCall} disabled={loading} className="w-full">
                {loading ? "Starting..." : "Start Call"}
              </Button>
            ) : (
              <Button
                variant="destructive"
                onClick={endCall}
                className="w-full"
              >
                <PhoneOff className="w-4 h-4 mr-2" />
                Disconnect
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default MedicalVoiceAgent;