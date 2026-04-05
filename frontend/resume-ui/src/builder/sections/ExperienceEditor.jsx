import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function ExperienceEditor() {
  const { id: resumeId } = useParams(); // ✅ FIXED
  const { getResumeById, updateResume } = useResume();

  const resume = getResumeById(resumeId);
  if (!resume) return null;

  // ✅ SAFE ACCESS
  const section = resume.sectionsData?.experience ?? { items: [] };
  const items = section.items || [];

  const [open, setOpen] = useState(true);

  /* ================= ADD ================= */
  function addExperience() {
    const updatedItems = [
      ...items,
      {
        id: Date.now().toString(),
        role: "",
        company: "",
        startDate: "",
        endDate: "",
        description: ""
      }
    ];

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        experience: { items: updatedItems }
      }
    });
  }

  /* ================= UPDATE ================= */
  function updateItem(id, field, value) {
    const updatedItems = items.map((exp) =>
      exp.id === id ? { ...exp, [field]: value } : exp
    );

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        experience: { items: updatedItems }
      }
    });
  }

  /* ================= REMOVE ================= */
  function removeItem(id) {
    const updatedItems = items.filter((exp) => exp.id !== id);

    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        experience: { items: updatedItems }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div
        className="accordion-header"
        onClick={() => setOpen(!open)}
      >
        <span>Experience</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <div className="add-bar" onClick={addExperience}>
            + Add Experience
          </div>

          {/* ✅ EMPTY STATE */}
          {items.length === 0 && (
            <p style={{ opacity: 0.6 }}>No experience added yet</p>
          )}

          {items.map((exp) => (
            <div key={exp.id} className="nested-card">
              <div className="nested-header">
                <strong>{exp.role || "New Experience"}</strong>
                <button
                  className="danger"
                  onClick={() => removeItem(exp.id)}
                >
                  Remove
                </button>
              </div>

              <div className="two-col">
                <input
                  placeholder="Role"
                  value={exp.role || ""}
                  onChange={(e) =>
                    updateItem(exp.id, "role", e.target.value)
                  }
                />

                <input
                  placeholder="Company"
                  value={exp.company || ""}
                  onChange={(e) =>
                    updateItem(exp.id, "company", e.target.value)
                  }
                />

                <input
                  placeholder="Start Date"
                  value={exp.startDate || ""}
                  onChange={(e) =>
                    updateItem(exp.id, "startDate", e.target.value)
                  }
                />

                <input
                  placeholder="End Date"
                  value={exp.endDate || ""}
                  onChange={(e) =>
                    updateItem(exp.id, "endDate", e.target.value)
                  }
                />
              </div>

              <textarea
                placeholder="Description"
                value={exp.description || ""}
                onChange={(e) =>
                  updateItem(exp.id, "description", e.target.value)
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExperienceEditor;