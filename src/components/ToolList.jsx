import { useToolsContext } from "../context/ToolsContext";
import ToolCard from "./ToolCard";

function ToolList() {

    const {tools} = useToolsContext();

    return( 
       <> 
        
        <div className="tool-list">
            {
                tools.map((tool)=>
                    <ToolCard key={tool.id} tool={tool} />
                )
            }    
        </div>
        
        </>
    )
}

export default ToolList;
