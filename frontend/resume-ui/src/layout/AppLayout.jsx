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
console.log("🔥 BuilderHeader FILE LOADED");

const DEFAULT_SECTIONS = ["experience", "education", "projects", "skills"];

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
  console.log("🟢 ResumeEditor mounted");

  const { id: resumeId } = useParams();
  console.log("🟡 resumeId from URL:", resumeId);

  const { getResumeById, updateResume, upsertResume } = useResume();

  const resume = getResumeById(resumeId);
  console.log("🟡 resume from context:", resume);

  /* ✅ HYDRATE CONTEXT */
  useEffect(() => {
    console.log("🔵 useEffect triggered");

    if (!resumeId) {
      console.error("❌ No resumeId found");
      return;
    }

    if (resume) {
      console.log("✅ Resume already in context, skipping fetch");
      return;
    }

    console.log("🟠 Fetching resume from backend...");

    fetchResumeById(resumeId)
      .then((data) => {
        console.log("🟢 Backend response:", data);

        const parsedData = JSON.parse(data.data || "{}");
        console.log("🟢 Parsed backend data:", parsedData);

        let sectionsOrder = parsedData.sectionsOrder || [];
        let sectionsData = parsedData.sectionsData || {};

        DEFAULT_SECTIONS.forEach((sec) => {
          if (!sectionsOrder.includes(sec)) {
            sectionsOrder.push(sec);
          }
        });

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

        console.log("🟢 Final parsed resume:", parsed);

        upsertResume(parsed);
        console.log("✅ Resume inserted into context");
      })
      .catch((err) => {
        console.error("❌ Fetch error:", err);
      });

  }, [resumeId]);

  /* ✅ AUTOSAVE */
  const debouncedSave = useCallback(
    debounce((updated) => {
      console.log("💾 Autosaving resume:", updated);

      saveResume(resumeId, {
        name: updated.name,
        template: updated.template,
        data: JSON.stringify({
          personalInfo: updated.personalInfo,
          sectionsOrder: updated.sectionsOrder,
          sectionsData: updated.sectionsData
        })
      }).catch((err) => {
        console.error("❌ Save error:", err);
      });
    }, 800),
    [resumeId]
  );

  function persist(updatedResume) {
    console.log("🟣 Persist called:", updatedResume);

    updateResume(resumeId, updatedResume);
    debouncedSave(updatedResume);
  }

  /* 🚨 IMPORTANT DEBUG */
  if (!resume) {
    console.warn("⚠️ Resume is NULL → Header will NOT render yet");

    return <div style={{ padding: 40 }}>Loading resume…</div>;
  }

  console.log("✅ Rendering with resume:", resume);

  let sectionsOrder = resume.sectionsOrder || [];
  let sectionsData = resume.sectionsData || {};

  DEFAULT_SECTIONS.forEach((sec) => {
    if (!sectionsOrder.includes(sec)) {
      sectionsOrder.push(sec);
    }
  });

  sectionsData = {
    ...DEFAULT_SECTION_DATA,
    ...sectionsData
  };

  const TemplateComponent =
    TEMPLATE_MAP[resume.template] || DefaultTemplate;

  function handleDragEnd(result) {
    if (!result.destination) return;

    console.log("🔄 Drag event:", result);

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
      {/* 🔥 HEADER DEBUG */}
      {console.log("🧩 Rendering BuilderHeader with:", resume)}

      <BuilderHeader resume={resume} resumeId={resumeId} />

      <div className="builder-body">
        <div className="editor-panel">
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