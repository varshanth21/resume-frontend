import { createContext, useContext, useState } from "react";

const ResumeContext = createContext();

/* ✅ Normalize ONCE when inserting/updating */
function normalizeResume(resume) {
  return {
    id: resume.id,
    name: resume.name ?? "Untitled Resume",
    template: resume.template ?? "default",

    personalInfo: resume.personalInfo ?? {
      fullName: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      website: "",
      linkedin: "",
      github: ""
    },

    sectionsOrder: resume.sectionsOrder ?? [
      "summary",
      "experience",
      "education",
      "skills",
      "projects",
      "certifications",
      "languages"
    ],

    sectionsData: resume.sectionsData ?? {
      summary: { content: "" },
      experience: { items: [] },
      education: { items: [] },
      skills: { items: [] },
      projects: { items: [] },
      certifications: { items: [] },
      languages: { items: [] }
    }
  };
}

export function ResumeProvider({ children }) {
  // ✅ START EMPTY — backend is the source of truth
  const [resumes, setResumes] = useState([]);

  function getResumeById(id) {
    return resumes.find((r) => r.id === id) || null;
  }

  // ✅ Used by ResumeEditor to hydrate from backend
  function upsertResume(resume) {
    const normalized = normalizeResume(resume);

    setResumes((prev) => {
      const exists = prev.find((r) => r.id === normalized.id);
      if (exists) {
        return prev.map((r) =>
          r.id === normalized.id ? normalized : r
        );
      }
      return [...prev, normalized];
    });
  }

  // ✅ Used by editors (autosave, field edits)
  function updateResume(id, updatedResume) {
    setResumes((prev) =>
      prev.map((r) =>
        r.id === id ? normalizeResume(updatedResume) : r
      )
    );
  }

  return (
    <ResumeContext.Provider
      value={{
        resumes,
        getResumeById,
        upsertResume,
        updateResume
      }}
    >
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  return useContext(ResumeContext);
}
