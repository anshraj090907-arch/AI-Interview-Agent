import type { Profile } from "../data/profiles";
import { interviewBank } from "../data/interviewBank";

export async function getNextQuestion(profile: Profile, questionIndex: number) {
  try {
    const response = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ profile, questionIndex })
    });
    if (response.ok) return (await response.json()).question;
  } catch {}
  return interviewBank[questionIndex % interviewBank.length];
}