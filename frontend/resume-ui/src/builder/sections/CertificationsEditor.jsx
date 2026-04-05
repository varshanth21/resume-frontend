import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

function CertificationsEditor() {
  const { id :resumeId } = useParams();
  const { getResumeById, updateResume } = useResume();
  const resume = getResumeById(resumeId);
  if (!resume) return null;

  const section =
    resume.sectionsData.certifications || { items: [] };

  const [open, setOpen] = useState(true);

  function addCertification() {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        certifications: {
          items: [
            ...section.items,
            {
              id: Date.now().toString(),
              name: "",
              issuer: "",
              year: ""
            }
          ]
        }
      }
    });
  }

  function updateItem(id, field, value) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        certifications: {
          items: section.items.map((c) =>
            c.id === id ? { ...c, value } : c
          )
        }
      }
    });
  }

  function removeItem(id) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        certifications: {
          items: section.items.filter((c) => c.id !== id)
        }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <span>Certifications</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <div className="add-bar" onClick={addCertification}>
            + Add Certification
          </div>

          {section.items.map((c) => (
            <div key={c.id} className="nested-card">
              <div className="nested-header">
                <strong>{c.name || "New Certification"}</strong>
                <button className="danger" onClick={() => removeItem(c.id)}>
                  Remove
                </button>
              </div>

              <input
                placeholder="Certification Name"
                value={c.name}
                onChange={(e) => updateItem(c.id, "name", e.target.value)}
              />
              <input
                placeholder="Issuer"
                value={c.issuer}
                onChange={(e) => updateItem(c.id, "issuer", e.target.value)}
              />
              <input
                placeholder="Year"
                value={c.year}
                onChange={(e) => updateItem(c.id, "year", e.target.value)}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CertificationsEditor;
