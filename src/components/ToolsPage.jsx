import ToolList from "./ToolList.jsx";

function ToolsPage() {
  return (
    <main className="page">
      <h2 className="page-title">Tools you can borrow</h2>
      <p className="page-intro">
        Borrow a tool for up to a week. Checked-out tools come back on Saturdays.
      </p>
      <ToolList />
    </main>
  );
}

export default ToolsPage;
