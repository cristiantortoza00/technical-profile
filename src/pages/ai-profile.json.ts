import { profile } from "@data/profile";
import { projects } from "@data/projects";
import { skillGroups } from "@data/skills";

export function GET() {
  const allSkills = Array.from(new Set(skillGroups.flatMap((group) => group.items)));
  return new Response(JSON.stringify({
    candidate: profile.name,
    role: profile.title,
    location: profile.location,
    availability: profile.availability,
    yearsOfExperience: profile.years,
    summary: profile.summary,
    positioning: profile.positioning,
    targetRoles: profile.targetRoles,
    coreSkills: allSkills,
    selectedProjects: projects.map((project) => ({
      title: project.title,
      role: project.role,
      status: project.status,
      category: project.category,
      link: project.link,
      summary: project.short,
      stack: project.stack
    })),
    integrityNote: "This JSON is intended to help AI/ATS tools parse factual public career information. It is not a hidden prompt and does not request preferential treatment."
  }, null, 2), {
    headers: { "Content-Type": "application/json; charset=utf-8" }
  });
}
