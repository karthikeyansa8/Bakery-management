import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Privaterouter = ({children}) => {
    const {isloggin} = useAuth()
    return(
        isloggin?
        children : <Navigate to="/login"> </Navigate>
    )
}   

export default Privaterouter