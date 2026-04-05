import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function EducationEditor() {
  const { id: resumeId } = useParams(); // ✅ FIXED
  const { getResumeById, updateResume } = useResume();

  const resume = getResumeById(resumeId);
  if (!resume) return null;

  // ✅ SAFE + FRESH DATA ACCESS
  const section = resume.sectionsData?.education ?? { items: [] };
  const items = section.items || [];

  const [open, setOpen] = useState(true);

  /* ================= ADD ================= */
  function addEducation() {
    const updatedItems = [
      ...items,
      {
        id: Date.now().toString(),
        degree: "",
        institution: "",
        year: "",
        cgpa: ""
      }
    ];

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        education: { items: updatedItems }
      }
    });
  }

  /* ================= UPDATE ================= */
  function updateEducation(id, field, value) {
    const updatedItems = items.map((edu) =>
      edu.id === id ? { ...edu, [field]: value } : edu
    );

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        education: { items: updatedItems }
      }
    });
  }

  /* ================= REMOVE ================= */
  function removeEducation(id) {
    const updatedItems = items.filter((edu) => edu.id !== id);

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        education: { items: updatedItems }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div
        className="accordion-header"
        onClick={() => setOpen(!open)}
      >
        <span>Education</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <div className="add-bar" onClick={addEducation}>
            + Add Education
          </div>

          {/* ✅ EMPTY STATE */}
          {items.length === 0 && (
            <p style={{ opacity: 0.6 }}>No education added yet</p>
          )}

          {items.map((edu) => (
            <div key={edu.id} className="nested-card">
              <div className="nested-header">
                <strong>{edu.degree || "New Education"}</strong>
                <button
                  className="danger"
                  onClick={() => removeEducation(edu.id)}
                >
                  Remove
                </button>
              </div>

              <input
                placeholder="Degree (e.g. B-Tech)"
                value={edu.degree || ""}
                onChange={(e) =>
                  updateEducation(edu.id, "degree", e.target.value)
                }
              />

              <input
                placeholder="Institution / College"
                value={edu.institution || ""}
                onChange={(e) =>
                  updateEducation(edu.id, "institution", e.target.value)
                }
              />

              <input
                placeholder="Duration (e.g. 2022 - 2026)"
                value={edu.year || ""}
                onChange={(e) =>
                  updateEducation(edu.id, "year", e.target.value)
                }
              />

              <input
                placeholder="CGPA / Score"
                value={edu.cgpa || ""}
                onChange={(e) =>
                  updateEducation(edu.id, "cgpa", e.target.value)
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EducationEditor;