import {useEffect, useState, createContext, useContext, Children } from "react"


const toolsContext = createContext()

export default function ToolsContext({children}){
    const [tools, setTools] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(()=>{
        
        async function fetchTools(){
        
            try {

                const res = await fetch('http://localhost:5173/api/tools')
                if(!res.ok){
                    return;
                }

                const fetchedTools = await res.json();
                console.log('FetchedTools: ', fetchedTools);

                setTools(fetchedTools);

            } catch (error) {
                console.log(error);            
            }finally{
                
                setLoading(false);
            }
        }
        fetchTools();
    }, []);



    return( <toolsContext.Provider value={{
        tools, setTools, loading 
    }}>
        {children}
        </toolsContext.Provider>

    )
}

export function useToolsContext(){
    const context = useContext(toolsContext);
    return context;
}
