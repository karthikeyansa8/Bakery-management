import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Publicrouter = ({children}) => {
    const {isloggin} = useAuth()
    return(
        !isloggin?
        children : <Navigate to="/dashboard"> </Navigate>
    )
}

export default Publicrouter