import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function PersonalInfoEditor() {
  // ✅ FIX: correct param name
  const { id: resumeId } = useParams();

  const { getResumeById, updateResume } = useResume();

  const resume = getResumeById(resumeId);
  if (!resume) return null;

  const info = resume.personalInfo;

  const [open, setOpen] = useState(true);

  function updateField(field, value) {
    updateResume(resumeId, {
      ...resume,
      personalInfo: {
        ...info,
        [field]: value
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
        <span>Personal Info</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content two-col">
          <input
            placeholder="Full Name"
            value={info.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
          />
          <input
            placeholder="Title"
            value={info.title}
            onChange={(e) => updateField("title", e.target.value)}
          />
          <input
            placeholder="Email"
            value={info.email}
            onChange={(e) => updateField("email", e.target.value)}
          />
          <input
            placeholder="Phone"
            value={info.phone}
            onChange={(e) => updateField("phone", e.target.value)}
          />
          <input
            placeholder="Location"
            value={info.location}
            onChange={(e) => updateField("location", e.target.value)}
          />
          <input
            placeholder="Website"
            value={info.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
          <input
            placeholder="LinkedIn"
            value={info.linkedin}
            onChange={(e) => updateField("linkedin", e.target.value)}
          />
          <input
            placeholder="GitHub"
            value={info.github}
            onChange={(e) => updateField("github", e.target.value)}
          />
        </div>
      )}
    </div>
  );
}

export default PersonalInfoEditor;