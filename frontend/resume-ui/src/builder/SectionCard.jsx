function SectionCard({ section, onChange, onToggle, onDelete }) {
    function handleInputChange(key, value) {
      onChange(section.id, {
        ...section,
        content: {
          ...section.content,
          value
        }
      });
    }
  
    return (
      <div className="section-card">
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <h3>{section.title}</h3>
  
          <div>
            <label style={{ marginRight: "8px" }}>
              <input
                type="checkbox"
                checked={section.isVisible}
                onChange={() => onToggle(section.id)}
              />{" "}
              Visible
            </label>
  
            <button
              onClick={() => onDelete(section.id)}
              style={{
                background: "red",
                color: "white",
                border: "none",
                padding: "4px 6px",
                borderRadius: "4px",
                cursor: "pointer"
              }}
            >
              Delete
            </button>
          </div>
        </div>
  
        {Object.entries(section.content).map(([key, value]) => (
          <div key={key}>
            <label>{key}</label>
            <input
              value={value}
              onChange={(e) => handleInputChange(key, e.target.value)}
            />
          </div>
        ))}
      </div>
    );
  }
  
  export default SectionCard;
  