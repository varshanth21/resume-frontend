export default function ModernTemplate({ resume }) {
  if (!resume) return null;

  const { personalInfo = {}, sectionsData = {} } = resume;

  // ✅ SAFE NORMALIZATION
  const summary = sectionsData.summary ?? { content: "" };
  const experience = sectionsData.experience?.items ?? [];
  const education = sectionsData.education?.items ?? [];
  const skills = sectionsData.skills?.items ?? [];
  const projects = sectionsData.projects?.items ?? [];
  const certifications = sectionsData.certifications?.items ?? [];
  const languages = sectionsData.languages?.items ?? [];

  return (
    <div className="resume-paper modern-template">
      <div className="modern-layout">

        {/* ========== LEFT SIDEBAR ========== */}
        <aside className="modern-sidebar">
          <div className="sidebar-header">
            <h1>{personalInfo.fullName || ""}</h1>
            <p className="sidebar-title">{personalInfo.title || ""}</p>
          </div>

          {/* CONTACT */}
          <div className="sidebar-section">
            <h3>CONTACT</h3>
            {personalInfo.email && <p>{personalInfo.email}</p>}
            {personalInfo.phone && <p>{personalInfo.phone}</p>}
            {personalInfo.website && <p>{personalInfo.website}</p>}
            {personalInfo.linkedin && <p>{personalInfo.linkedin}</p>}
            {personalInfo.github && <p>{personalInfo.github}</p>}
            {personalInfo.location && <p>{personalInfo.location}</p>}
          </div>

          {/* EDUCATION */}
          {education.length > 0 && (
            <div className="sidebar-section">
              <h3>EDUCATION</h3>
              {education.map((edu, i) => (
                <div key={i} className="sidebar-entry">
                  <strong>
                    {edu.degree || ""}
                    {edu.institution && `, ${edu.institution}`}
                  </strong>
                  <span>{edu.year || ""}</span>
                  {edu.cgpa && <p>CGPA: {edu.cgpa}</p>}
                </div>
              ))}
            </div>
          )}

          {/* SKILLS */}
          {skills.length > 0 && (
            <div className="sidebar-section">
              <h3>SKILLS</h3>
              {skills.map((skill, i) => (
                <p key={i}>{skill}</p>
              ))}
            </div>
          )}
        </aside>

        {/* ========== RIGHT CONTENT ========== */}
        <main className="modern-content">

          {/* SUMMARY */}
          {summary.content && (
            <section className="content-section">
              <h2>SUMMARY</h2>
              <p>{summary.content}</p>
            </section>
          )}

          {/* EXPERIENCE */}
          {experience.length > 0 && (
            <section className="content-section">
              <h2>EXPERIENCE</h2>

              {experience.map((exp, i) => (
                <div key={i} className="entry">
                  <div className="entry-header">
                    <strong>
                      {exp.role || ""}
                      {exp.company && `, ${exp.company}`}
                    </strong>
                    <span className="entry-date">
                      {exp.startDate || ""}
                      {exp.endDate && ` – ${exp.endDate}`}
                    </span>
                  </div>
                  {exp.description && (
                    <p className="entry-description">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

          {/* PROJECTS */}
          {projects.length > 0 && (
            <section className="content-section">
              <h2>PROJECTS</h2>

              {projects.map((proj, i) => (
                <div key={i} className="entry">
                  <div className="entry-header">
                    <strong>{proj.name || ""}</strong>
                    {proj.link && (
                      <span className="entry-date">
                        {proj.link}
                      </span>
                    )}
                  </div>
                  {proj.description && (
                    <p className="entry-description">
                      {proj.description}
                    </p>
                  )}
                </div>
              ))}
            </section>
          )}

        </main>
      </div>
    </div>
  );
}