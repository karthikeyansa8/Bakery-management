import { NavLink, useNavigate } from "react-router-dom";
import api from "../services/api";

const Sidebar = () => {

    const navigate = useNavigate();

    const is_superuser = localStorage.getItem("is_superuser");
    console.log("is_superuser:", is_superuser);
    // const role = "admin";

    const logout = () => {

        localStorage.clear();

        navigate("/login");

    };

    return (

        <div className="w-64 bg-orange-500 text-white min-h-screen">

            <h1 className="text-3xl font-bold text-center py-6 border-b">

                🥐 Bakery

            </h1>

            <nav className="mt-5 flex flex-col">

                <NavLink to="/dashboard" className="px-6 py-4 hover:bg-orange-600">
                    Dashboard
                </NavLink>

                {
                    is_superuser === "true" && (
                        <NavLink to="/products" className="px-6 py-4 hover:bg-orange-600" >
                            Products
                        </NavLink>)
                }

                <NavLink to="/orders" className="px-6 py-4 hover:bg-orange-600">
                    Orders
                </NavLink>

                <button onClick={logout} className="text-left px-6 py-4 hover:bg-red-600 mt-auto">
                    Logout
                </button>

            </nav>

        </div>

    );

};

export default Sidebar;