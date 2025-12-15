import './Button.css'
import {useContext} from "react";
import { Context } from '../../context/Context.jsx';

function Button() {
    const { color, setColor } = useContext(Context);
    return (
        <button className="custom-button" onClick={() => setColor("Red")}>Red!</button>
    )
}

export default Button;