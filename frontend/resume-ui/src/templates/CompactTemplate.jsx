export default function CompactTemplate({ resume }) {
  // ✅ SAFETY: guard resume entirely
  if (!resume) return null;

  const { personalInfo = {}, sectionsData = {} } = resume;

  // ✅ SAFETY: guard each section explicitly
  const summary = sectionsData.summary || { content: "" };
  const experience = sectionsData.experience?.items || [];
  const education = sectionsData.education?.items || [];
  const skills = sectionsData.skills?.items || [];
  const projects = sectionsData.projects?.items || [];

  return (
    <div className="resume-paper compact-template">

      {/* ---------- HEADER ---------- */}
      <div className="compact-header">
        <div>
          <h1>{personalInfo.fullName}</h1>
          {personalInfo.title && <p>{personalInfo.title}</p>}
        </div>

        <div className="compact-contact">
          {personalInfo.email && <div>{personalInfo.email}</div>}
          {personalInfo.phone && <div>{personalInfo.phone}</div>}
          {personalInfo.location && <div>{personalInfo.location}</div>}
          {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
          {personalInfo.github && <div>{personalInfo.github}</div>}
          {personalInfo.website && <div>{personalInfo.website}</div>}
        </div>
      </div>

      {/* ---------- SUMMARY ---------- */}
      {summary.content && (
        <>
          <div className="compact-bar">SUMMARY</div>
          <p className="compact-text">{summary.content}</p>
        </>
      )}

      {/* ---------- EXPERIENCE ---------- */}
      {experience.length > 0 && (
        <>
          <div className="compact-bar">WORK EXPERIENCE</div>
          {experience.map((exp, i) => (
            <div key={i} className="compact-entry">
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
                <p className="entry-description">{exp.description}</p>
              )}
            </div>
          ))}
        </>
      )}

      {/* ---------- EDUCATION ---------- */}
      {education.length > 0 && (
        <>
          <div className="compact-bar">EDUCATION</div>
          {education.map((edu, i) => (
            <div key={i} className="compact-entry">
              <div className="entry-header">
                <strong>
                  {edu.degree}
                  {edu.institution && `, ${edu.institution}`}
                </strong>
                <span className="entry-date">{edu.year}</span>
              </div>
              {edu.cgpa && (
                <p className="entry-description">CGPA: {edu.cgpa}</p>
              )}
            </div>
          ))}
        </>
      )}

      {/* ---------- SKILLS ---------- */}
      {skills.length > 0 && (
        <>
          <div className="compact-bar">SKILLS</div>
          <p className="compact-text">
            {skills.join(" | ")}
          </p>
        </>
      )}

      {/* ---------- PROJECTS ---------- */}
      {projects.length > 0 && (
        <>
          <div className="compact-bar">PROJECTS</div>
          {projects.map((proj, i) => (
            <div key={i} className="compact-entry">
              <div className="entry-header">
                <strong>{proj.name}</strong>
                {proj.link && (
                  <span className="entry-date">{proj.link}</span>
                )}
              </div>
              {proj.description && (
                <p className="entry-description">{proj.description}</p>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}