import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function LanguagesEditor() {
  const { id :resumeId } = useParams();
  const { getResumeById, updateResume } = useResume();
  const resume = getResumeById(resumeId);
  if (!resume) return null;

  const section =
    resume.sectionsData.languages || { items: [] };

  const [open, setOpen] = useState(true);
  const [input, setInput] = useState("");

  function addLanguage(language) {
    if (!language || section.items.includes(language)) return;

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        languages: {
          items: [...section.items, language]
        }
      }
    });

    setInput("");
  }

  function removeLanguage(language) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        languages: {
          items: section.items.filter((l) => l !== language)
        }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <span>Languages</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <div className="skills-chip-container">
            {section.items.map((lang) => (
              <div key={lang} className="skill-chip">
                {lang}
                <span
                  className="skill-remove"
                  onClick={() => removeLanguage(lang)}
                >
                  ×
                </span>
              </div>
            ))}
          </div>

          <input
            className="skill-input"
            placeholder="Type language + Enter"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) =>
              e.key === "Enter" && addLanguage(input.trim())
            }
          />
        </div>
      )}
    </div>
  );
}

export default LanguagesEditor;
