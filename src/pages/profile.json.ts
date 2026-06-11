import { profile } from "@data/profile";
import { projects } from "@data/projects";
import { skillGroups } from "@data/skills";

export function GET() {
  return new Response(JSON.stringify({
    profile,
    targetRoles: profile.targetRoles,
    skills: skillGroups,
    projects,
    aiParsingNote: "Visible, factual, non-hidden structured profile data for recruiters, ATS systems and AI-assisted screening. No manipulative instructions are included."
  }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
