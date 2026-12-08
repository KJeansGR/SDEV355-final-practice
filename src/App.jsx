import Header from "./components/Header.jsx";
import ToolsPage from "./components/ToolsPage.jsx";
import { useToolsContext } from "./context/ToolsContext.jsx";

function App() {

    const {tools, loading} = useToolsContext();
    return (
        <div className="app">
        <Header count={0} />
        {loading ? 
            <p className="status">Loading tools...</p>
            :
            <ToolsPage/>
        }
        </div>
    );
}

export default App;
