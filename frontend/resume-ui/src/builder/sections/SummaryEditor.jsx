import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function SummaryEditor() {
  const { id: resumeId } = useParams();
  const { getResumeById, updateResume } = useResume();

  const resume = getResumeById(resumeId);
  if (!resume) return null;

  // ✅ ABSOLUTE SAFETY: never assume summary exists
  const summary =
    resume.sectionsData?.summary ?? { content: "" };

  const [open, setOpen] = useState(true);

  function updateContent(value) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        summary: {
          content: value
        }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div
        className="accordion-header"
        onClick={() => setOpen(!open)}
        style={{ cursor: "pointer" }}
      >
        <span>Summary</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <textarea
            placeholder="Brief professional summary…"
            value={summary.content}
            onChange={(e) => updateContent(e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

export default SummaryEditor;