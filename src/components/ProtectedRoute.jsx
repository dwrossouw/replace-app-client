import { useContext } from "react";
import { AuthContext } from "../context/auth.context";
import { Navigate } from "react-router-dom";


function ProtectedRoute (props){

    const {loggedUser} = useContext(AuthContext);

    if(loggedUser){
        return props.children;
    } else {
        return <Navigate to="/login" replace/>
    }
}

export default ProtectedRoute;