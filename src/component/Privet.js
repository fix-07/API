import { Navigate } from "react-router-dom";

const Privet =({children,lol})=>{
    return(
        <div className="privet-container">
            {
                lol ? children: <Navigate to="/"></Navigate>
            }
        </div>
    )
}
export default Privet;