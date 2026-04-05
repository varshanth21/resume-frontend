export default function DefaultTemplate({ resume }) {
  if (!resume) return null;

  const { personalInfo, sectionsData = {} } = resume;

  // ✅ SAFE NORMALIZATION
  const summary = sectionsData.summary ?? { content: "" };
  const experience = sectionsData.experience?.items ?? [];
  const education = sectionsData.education?.items ?? [];
  const skills = sectionsData.skills?.items ?? [];
  const projects = sectionsData.projects?.items ?? [];
  const certifications = sectionsData.certifications?.items ?? [];
  const languages = sectionsData.languages?.items ?? [];

  return (
    <div className="resume-paper default-template">
      {/* keep your existing JSX below */}
        {/* ================= HEADER ================= */}
        <header className="default-header">
          <h1>{personalInfo.fullName || "YOUR NAME"}</h1>
  
          {personalInfo.title && (
            <p className="default-title">{personalInfo.title}</p>
          )}
  
          <div className="default-contact-line">
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.linkedin && <span>LinkedIn</span>}
            {personalInfo.github && <span>GitHub</span>}
          </div>
        </header>
  
        {/* ================= BODY ================= */}
        <main>
          {/* ===== SUMMARY ===== */}
          {"summary" in sectionsData && (
            <section className="default-section">
              <h2>SUMMARY</h2>
              <div className="section-divider" />
              <p className="section-text">
                {sectionsData.summary.content}
              </p>
            </section>
          )}
  
          {/* ===== EXPERIENCE ===== */}
          {sectionsData.experience?.items.length > 0 && (
            <section className="default-section">
              <h2>EXPERIENCE</h2>
              <div className="section-divider" />
  
              {sectionsData.experience.items.map((exp, i) => (
                <div key={i} className="entry">
                  <div className="entry-header">
                    <strong>
                      {exp.role}
                      {exp.company && `, ${exp.company}`}
                    </strong>
  
                    <span className="entry-date">
                      {exp.startDate}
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
  
        {/* ===== EDUCATION ===== */}
{sectionsData.education?.items.length > 0 && (
  <section className="default-section">
    <h2>EDUCATION</h2>
    <div className="section-divider" />

    {sectionsData.education.items.map((edu, i) => (
      <div key={i} className="entry">
        <div className="entry-header">
          <strong>
            {edu.degree}
            {edu.institution && `, ${edu.institution}`}
          </strong>

          <span className="entry-date">
            {edu.year}
          </span>
        </div>

        {edu.cgpa && (
          <p className="entry-description">
            CGPA: {edu.cgpa}
          </p>
        )}
      </div>
    ))}
  </section>
)}
  
          {/* ===== SKILLS ===== */}
          {sectionsData.skills?.items.length > 0 && (
            <section className="default-section">
              <h2>SKILLS</h2>
              <div className="section-divider" />
  
              <p className="skills-inline">
                {sectionsData.skills.items.join(", ")}
              </p>
            </section>
          )}
          {/* ===== PROJECTS ===== */}
{sectionsData.projects?.items.length > 0 && (
  <section className="default-section">
    <h2>PROJECTS</h2>
    <div className="section-divider" />

    {sectionsData.projects.items.map((proj, i) => (
      <div key={i} className="entry">
        <div className="entry-header">
          <strong>{proj.name}</strong>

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
    );
  }