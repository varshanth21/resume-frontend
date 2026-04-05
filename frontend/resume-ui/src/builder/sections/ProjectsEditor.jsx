import { useState } from "react";
import { useParams } from "react-router-dom";
import { useResume } from "../../store/ResumeContext";

export default function ProjectsEditor() {
  const { id: resumeId } = useParams();
  const { getResumeById, updateResume } = useResume();
  const resume = getResumeById(resumeId);

  if (!resume) return null;

  const section = resume.sectionsData.projects;
  const [open, setOpen] = useState(true);

  function addProject() {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        projects: {
          items: [
            ...section.items,
            {
              id: Date.now().toString(),
              name: "",
              link: "",
              description: ""
            }
          ]
        }
      }
    });
  }

  function updateProject(id, field, value) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        projects: {
          items: section.items.map((p) =>
            p.id === id ? { ...p, [field]: value } : p
          )
        }
      }
    });
  }

  function removeProject(id) {
    updateResume(resumeId, {
      ...resume,
      sectionsData: {
        ...resume.sectionsData,
        projects: {
          items: section.items.filter((p) => p.id !== id)
        }
      }
    });
  }

  return (
    <div className="editor-accordion">
      <div className="accordion-header" onClick={() => setOpen(!open)}>
        <span>Projects</span>
        <span className={`chevron ${open ? "open" : ""}`}>▼</span>
      </div>

      {open && (
        <div className="accordion-content">
          <div className="add-bar" onClick={addProject}>
            + Add Project
          </div>

          {section.items.map((project) => (
            <div key={project.id} className="nested-card">
              <div className="nested-header">
                <strong>{project.name || "New Project"}</strong>
                <button
                  className="danger"
                  onClick={() => removeProject(project.id)}
                >
                  Remove
                </button>
              </div>

              <input
                placeholder="Project Name"
                value={project.name}
                onChange={(e) =>
                  updateProject(project.id, "name", e.target.value)
                }
              />

              <input
                placeholder="Project Link"
                value={project.link}
                onChange={(e) =>
                  updateProject(project.id, "link", e.target.value)
                }
              />

              <textarea
                placeholder="Project description"
                value={project.description}
                onChange={(e) =>
                  updateProject(project.id, "description", e.target.value)
                }
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
