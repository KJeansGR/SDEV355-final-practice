import { useToolsContext } from "../context/ToolsContext";

function Header({ count }) {
    
    const{tools} = useToolsContext();

    return (
    <header className="header">
      <h1 className="header-title">Tool Library</h1>
      <p className="header-count">{tools.length} tools</p>
    </header>
  );
}

export default Header;
