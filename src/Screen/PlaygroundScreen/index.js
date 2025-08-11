import { useParams } from "react-router-dom";
export const PlaygroundScreen = () => {
    const param = useParams();
    console.log( param );
    return <h1 className="child">Playground Screen</h1>
}