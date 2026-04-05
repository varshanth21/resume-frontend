import { useParams } from "react-router-dom";
import { useEffect, useCallback } from "react";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

import { useResume } from "../store/ResumeContext";
import { fetchResumeById, updateResume as saveResume } from "../api/resumeApi";
import { debounce } from "../utils/debounce";

import BuilderHeader from "./BuilderHeader";
import AddSectionMenu from "./AddSectionMenu";

/* Section editors */
import PersonalInfoEditor from "./sections/PersonalInfoEditor";
import SummaryEditor from "./sections/SummaryEditor";
import ExperienceEditor from "./sections/ExperienceEditor";
import EducationEditor from "./sections/EducationEditor";
import SkillsEditor from "./sections/SkillsEditor";
import ProjectsEditor from "./sections/ProjectsEditor";
import CertificationsEditor from "./sections/CertificationsEditor";
import LanguagesEditor from "./sections/LanguagesEditor";

/* Templates */
import DefaultTemplate from "../templates/DefaultTemplate";
import ModernTemplate from "../templates/ModernTemplate";
import CompactTemplate from "../templates/CompactTemplate";

/* ✅ DEFAULT SECTIONS (ALWAYS PRESENT) */
const DEFAULT_SECTIONS = ["experience", "education", "projects", "skills"];

/* ✅ SAFE INITIAL DATA STRUCTURE */
const DEFAULT_SECTION_DATA = {
  experience: { items: [] },
  education: { items: [] },
  projects: { items: [] },
  skills: { items: [] },
  certifications: { items: [] },
  languages: { items: [] }
};

function EditorByKey({ sectionKey }) {
  switch (sectionKey) {
    case "experience": return <ExperienceEditor />;
    case "education": return <EducationEditor />;
    case "skills": return <SkillsEditor />;
    case "projects": return <ProjectsEditor />;
    case "certifications": return <CertificationsEditor />;
    case "languages": return <LanguagesEditor />;
    default: return null;
  }
}

const TEMPLATE_MAP = {
  default: DefaultTemplate,
  modern: ModernTemplate,
  compact: CompactTemplate
};

function ResumeEditor() {
  console.log("✅ ResumeEditor mounted");

  const { id: resumeId } = useParams();
  const { getResumeById, updateResume, upsertResume } = useResume();

  const resume = getResumeById(resumeId);

  /* ✅ HYDRATE CONTEXT */
  useEffect(() => {
    if (!resumeId || resume) return;

    fetchResumeById(resumeId)
      .then((data) => {
        const parsedData = JSON.parse(data.data || "{}");

        let sectionsOrder = parsedData.sectionsOrder || [];
        let sectionsData = parsedData.sectionsData || {};

        /* 🔥 FIX 1: FORCE DEFAULT SECTIONS */
        DEFAULT_SECTIONS.forEach((sec) => {
          if (!sectionsOrder.includes(sec)) {
            sectionsOrder.push(sec);
          }
        });

        /* 🔥 FIX 2: ENSURE SAFE DATA STRUCTURE */
        sectionsData = {
          ...DEFAULT_SECTION_DATA,
          ...sectionsData
        };

        const parsed = {
          id: data.id,
          name: data.name,
          template: data.template || "default",
          personalInfo: parsedData.personalInfo || {},
          sectionsOrder,
          sectionsData
        };

        upsertResume(parsed);
      })
      .catch(console.error);

  }, [resumeId]);

  /* ✅ AUTOSAVE */
  const debouncedSave = useCallback(
    debounce((updated) => {
      saveResume(resumeId, {
        name: updated.name,
        template: updated.template,
        data: JSON.stringify({
          personalInfo: updated.personalInfo,
          sectionsOrder: updated.sectionsOrder,
          sectionsData: updated.sectionsData
        })
      }).catch(console.error);
    }, 800),
    [resumeId]
  );

  function persist(updatedResume) {
    updateResume(resumeId, updatedResume);
    debouncedSave(updatedResume);
  }

  if (!resume) {
    return <div style={{ padding: 40 }}>Loading resume…</div>;
  }

  /* 🔥 FIX 3: NORMALIZE AGAIN (IMPORTANT) */
  let sectionsOrder = resume.sectionsOrder || [];
  let sectionsData = resume.sectionsData || {};

  /* Ensure defaults always exist */
  DEFAULT_SECTIONS.forEach((sec) => {
    if (!sectionsOrder.includes(sec)) {
      sectionsOrder.push(sec);
    }
  });

  /* Ensure safe data */
  sectionsData = {
    ...DEFAULT_SECTION_DATA,
    ...sectionsData
  };

  const TemplateComponent =
    TEMPLATE_MAP[resume.template] || DefaultTemplate;

  function handleDragEnd(result) {
    if (!result.destination) return;

    const reordered = Array.from(sectionsOrder);
    const [moved] = reordered.splice(result.source.index, 1);
    reordered.splice(result.destination.index, 0, moved);

    persist({
      ...resume,
      sectionsOrder: reordered
    });
  }

  return (
    <div className="builder-page">
      <BuilderHeader resume={resume} resumeId={resumeId} />

      <div className="builder-body">
        <div className="editor-panel">

          {/* 🔥 NOW DEFAULT SECTIONS WON'T APPEAR IN DROPDOWN */}
          <AddSectionMenu />

          <PersonalInfoEditor />
          <SummaryEditor />

          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="sections">
              {(provided) => (
                <div ref={provided.innerRef} {...provided.droppableProps}>
                  {sectionsOrder.map((key, index) => (
                    <Draggable key={key} draggableId={key} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          className="draggable-section"
                        >
                          <div
                            className="drag-handle"
                            {...provided.dragHandleProps}
                          >
                            ⠿
                          </div>

                          <div className="drag-content">
                            <EditorByKey sectionKey={key} />
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          </DragDropContext>
        </div>

        <div className="preview-panel">
          <TemplateComponent
            resume={{
              ...resume,
              sectionsOrder,
              sectionsData
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default ResumeEditor;