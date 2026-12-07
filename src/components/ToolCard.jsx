function ToolCard({ tool }) {
  return (
    <article className={tool.available ? "tool-card" : "tool-card out"}>
      <h3 className="tool-name">{tool.name}</h3>
      <p className="tool-category">{tool.category}</p>
      <p className="tool-status">
        {tool.available ? "Available" : "Checked out"}
      </p>
    </article>
  );
}

export default ToolCard;
