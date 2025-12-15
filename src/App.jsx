import './App.css'
import {useState} from "react";
import {Context} from "./context/Context.jsx";
import Page from "./components/page/Page.jsx";

function App() {
    const [color, setColor] = useState("green");
    return (
        <>
            <Context.Provider value={{color, setColor}}>
                <Page/>
            </Context.Provider>
        </>
    )
}

export default App
