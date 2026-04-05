import { useNavigate } from "react-router-dom";
import { useResume } from "../store/ResumeContext";
import { useAuth } from "../auth/AuthContext";

function BuilderHeader({ resume, resumeId }) {
  const { updateResume } = useResume();
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleChangeTemplate() {
    const templates = ["default", "modern", "compact"];
  
    const currentIndex = templates.indexOf(resume.template);
    const nextIndex = (currentIndex + 1) % templates.length;
  
    const nextTemplate = templates[nextIndex];
  
    updateResume(resumeId, {
      ...resume,
      template: nextTemplate
    });
  }

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="builder-header">
      {/* LEFT — GLASS EDITOR PILL */}
      <div className="builder-title-group">
        <div className="glass-editor-pill">
          <div className="pill-title">My Resume</div>
          <div className="pill-subtitle">Editor</div>
        </div>
      </div>

      {/* RIGHT — ACTION BUTTONS */}
      <div className="builder-actions">
        <button
          className="change-template"
          onClick={handleChangeTemplate}
        >
          Change Template
        </button>

        <button className="export-pdf">
          Export PDF
        </button>

        {/* ✅ NEW: LOGOUT BUTTON */}
        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default BuilderHeader;