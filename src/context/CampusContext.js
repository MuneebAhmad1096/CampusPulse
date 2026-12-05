import { createContext, useContext, useState } from "react";

const CampusContext = createContext();

export default function CampusProvider({ children }) {
    const [user, setUser] = useState(null);
    const [passes, setPasses] = useState([]);

    function loginUser(userData) {
        setUser(userData);
    }

    function logoutUser() {
        setUser(null);
    }

    function addPass(event) {
        if (passes.some((item) => item.id === event.id))
            return false;
        else {
            const newPass = { ...event, passId: "PUCIT-" + event.id + "-" + (user?.rollNo || "PUCIT")};
            setPasses((prev) => [newPass, ...prev]);
            return true;
        }
    }

    return (<CampusContext.Provider value={{ user, passes, loginUser, logoutUser, addPass }}>
        {children}
        </CampusContext.Provider>);
}

export function useCampus() {
    return useContext(CampusContext);
}