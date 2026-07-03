import { useContext, createContext } from "react";
import api from "../services/api";
import { useEffect, useState } from "react";

const Authcontext = createContext()
export const AuthProvider = ({children}) => {
    const [isloggin, setIsloggin] = useState()
    console.log("Loggin ",isloggin)

    useEffect(() => {
        api.get('dashboard/')
        .then((res) => {setIsloggin(true)})
        .catch((error) => {
            console.error("Error fetch", error)
            setIsloggin(false)})
    },[])

    return(
        <Authcontext.Provider value={{isloggin , setIsloggin}}>
            {children}
        </Authcontext.Provider>
    )
}
export const useAuth = () => useContext(Authcontext)
