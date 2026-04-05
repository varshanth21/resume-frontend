import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchResumes, createResume as createResumeApi } from "../api/resumeApi";
import { useAuth } from "../auth/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [resumes, setResumes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [resumeName, setResumeName] = useState("");

  /* ✅ LOAD RESUMES SAFELY (WITH DEBUG LOGS) */
  useEffect(() => {
    let cancelled = false;

    async function loadResumes() {
      // 🔥 LOG 1 — function invoked
      console.log("🔥 loadResumes() called");

      try {
        const data = await fetchResumes();

        // ✅ LOG 2 — fetch successful
        console.log("✅ fetchResumes success:", data);

        if (!cancelled) {
          setResumes(data || []);
        }
      } catch (err) {
        // ❌ LOG 3 — fetch failed
        console.log("❌ fetchResumes error:", err?.message);
        console.error(err);

        if (err?.message === "UNAUTHORIZED") {
          logout();
          navigate("/login", { replace: true });
        }
      } finally {
        // 🧹 LOG 4 — loading finished
        console.log("🧹 loadResumes finished");

        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadResumes();

    return () => {
      cancelled = true;
    };
  }, [navigate, logout]);

  async function handleCreate() {
    if (!resumeName.trim()) return;

    try {
      const newResume = await createResumeApi({
        name: resumeName,
        template: "default",
        data: JSON.stringify({
          personalInfo: {},
          sectionsOrder: [
            "summary",
            "experience",
            "education",
            "skills",
            "projects",
            "certifications",
            "languages"
          ],
          sectionsData: {
            summary: { content: "" },
            experience: { items: [] },
            education: { items: [] },
            skills: { items: [] },
            projects: { items: [] },
            certifications: { items: [] },
            languages: { items: [] }
          }
        })
      });

      setResumeName("");
      setShowModal(false);
      navigate(`/builder/${newResume.id}`);
    } catch (err) {
      console.error(err);
      alert("Failed to create resume");
    }
  }

  if (loading) {
    return <div style={{ padding: 40 }}>Loading resumes…</div>;
  }

  return (
    <div className="dashboard">
      <h1>Your Resumes</h1>
      <p>Craft, manage, and export your professional portfolio</p>

      <div className="resume-grid">
        {/* CREATE NEW */}
        <div
          className="resume-card create"
          onClick={() => setShowModal(true)}
        >
          <div className="plus">+</div>
          <span>Create New Resume</span>
        </div>

        {/* EXISTING RESUMES */}
        {resumes.map((resume) => (
          <div key={resume.id} className="resume-card">
            <h3>{resume.name}</h3>
            <span>Template: {resume.template}</span>
            <button onClick={() => navigate(`/builder/${resume.id}`)}>
              Open Editor
            </button>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h2>New Resume</h2>

            <input
              placeholder="Resume name..."
              value={resumeName}
              onChange={(e) => setResumeName(e.target.value)}
            />

            <div className="modal-actions">
              <button onClick={() => setShowModal(false)}>
                Cancel
              </button>
              <button className="primary" onClick={handleCreate}>
                Create
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;