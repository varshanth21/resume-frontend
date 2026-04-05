import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import SectionCard from "./SectionCard";

function SectionList({ sections, setSections }) {
  function handleDragEnd(result) {
    if (!result.destination) return;

    const items = Array.from(sections);
    const [moved] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, moved);

    setSections(items);
  }

  function updateSection(id, updated) {
    setSections(sections.map(s => (s.id === id ? updated : s)));
  }

  function toggleVisibility(id) {
    setSections(
      sections.map(s =>
        s.id === id ? { ...s, isVisible: !s.isVisible } : s
      )
    );
  }

  function deleteSection(id) {
    setSections(sections.filter(s => s.id !== id));
  }

  return (
    <DragDropContext onDragEnd={handleDragEnd}>
      <Droppable droppableId="sections">
        {(provided) => (
          <div ref={provided.innerRef} {...provided.droppableProps}>
            {sections.map((section, index) => (
              <Draggable
                key={section.id}
                draggableId={section.id}
                index={index}
              >
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <SectionCard
                      section={section}
                      onChange={updateSection}
                      onToggle={toggleVisibility}
                      onDelete={deleteSection}
                    />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export default SectionList;
