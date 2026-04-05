function LivePreview({ sections }) {
    return (
      <div className="resume-preview">
        {sections
          .filter(section => section.isVisible)
          .map(section => (
            <div className="preview-section" key={section.id}>
              <h4>{section.title}</h4>
              {Object.values(section.content).map((value, idx) => (
                <p key={idx}>{value}</p>
              ))}
            </div>
          ))}
      </div>
    );
  }
  
  export default LivePreview;