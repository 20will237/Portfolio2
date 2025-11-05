
import { createContext, useState } from "react";
import geminiMain from "../config/gemeni";

export const Context = createContext();

const ContextProvider = ({ children }) => {
    const [response, setResponse] = useState("");

    const askGemini = async (prompt) => {
        const reply = await geminiMain(prompt);
        setResponse(reply);
    };

    return (
        <Context.Provider value={{ askGemini, response }}>
            {children}
        </Context.Provider>
    );
};

export default ContextProvider;


