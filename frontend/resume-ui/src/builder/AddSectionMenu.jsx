import { useParams } from "react-router-dom";
import { useResume } from "../store/ResumeContext";

const AVAILABLE_SECTIONS = [
  "experience",
  "education",
  "skills",
  "projects",
  "certifications",
  "languages"
];

export default function AddSectionMenu() {
  const { id: resumeId } = useParams();
  const { getResumeById, updateResume } = useResume();

  const resume = getResumeById(resumeId);
  if (!resume) return null;

  function addSection(key) {
    if (resume.sectionsOrder.includes(key)) return;
  
    updateResume(resumeId, {
      ...resume,
      sectionsOrder: [...resume.sectionsOrder, key],
      sectionsData: {
        ...resume.sectionsData,
        [key]: resume.sectionsData[key] ?? (
          key === "summary"
            ? { content: "" }
            : { items: [] }
        )
      }
    });
  }
  

  return (
    <div className="add-section-menu">
  <select
    onChange={(e) => addSection(e.target.value)}
    defaultValue=""
  >
    <option value="" disabled>➕ Add section</option>
    <option value="experience">Experience</option>
    <option value="education">Education</option>
    <option value="skills">Skills</option>
    <option value="projects">Projects</option>
    <option value="certifications">Certifications</option>
    <option value="languages">Languages</option>
  </select>
</div>
  );
}
