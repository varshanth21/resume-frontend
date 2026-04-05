import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function SkillsEditor() {
  const { id :resumeId } = useParams();
  const { getResumeById, updateResume } = useResume();
  const resume = getResumeById(resumeId);
  if (!resume) return null;

  const section = resume.sectionsData.skills;
  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");

  function addSkill(skill) {
    if (!skill || section.items.includes(skill)) return;
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        skills: { items: [...section.items, skill] }
      }
    });
    setInput("");
  }

  function removeSkill(skill) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        skills: { items: section.items.filter(s => s !== skill) }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <span>Skills</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <div className="skills-chip-container">
            {section.items.map(s => (
              <div key={s} className="skill-chip">
                {s}<span className="skill-remove" onClick={() => removeSkill(s)}>×</span>
              </div>
            ))}
          </div>

          <input
            className="skill-input"
            placeholder="Type skill + Enter"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && addSkill(input.trim())}
          />
        </div>
      )}
    </div>
  );
}

export default SkillsEditor;