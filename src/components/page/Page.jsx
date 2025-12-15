import { useContext } from "react";
import { Context } from "../../context/Context";
import Button from "../button/Button.jsx";

function Page() {
    const { color } = useContext(Context);

    return (
        <>
            <div style={{ width: '500px', height: '500px', backgroundColor: color }}></div>
            <Button/>
        </>
    )
}
export default Page;