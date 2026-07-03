import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

const Register = () => {
    const {setIsloggin} = useAuth()
    const navigate = useNavigate()
    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState("")
    const [error, setError] = useState("")



    const payload = {
        "username": username,
        "password": password,
    }

    const handlesubmit = async (e) => {
        setLoading(true)
        e.preventDefault()

        try {

            const response = await api.post('register/' , payload)

            const data = await response.data

            console.log(payload)

            setSuccess(data)

            setUsername("")
            setPassword("")

            localStorage.setItem("id", data.user.id)
            localStorage.setItem("username", data.user.username)
            localStorage.setItem("is_superuser", data.user.is_superuser)
            
            setIsloggin(true)
            navigate("/dashboard")

        } catch (error) {

            console.error(`Error = > ${error}`)

            setError(error.response.data)

        } finally {

            setLoading(false)
        }



    }

    return (
        <div className="min-h-screen bg-orange-50 flex items-center justify-center">

            <div className="bg-white shadow-xl rounded-xl w-full max-w-md p-8">

                <h1 className="text-3xl font-bold text-center text-orange-600 mb-8">
                    Bakery Management
                </h1>

                <h2 className="text-xl font-semibold mb-6">
                    Register Staff
                </h2>

                <form onSubmit={handlesubmit} className="space-y-5">

                    <div>
                        <label className="block mb-2 font-medium"> Username </label>

                        <input
                            type="text"
                            placeholder="Enter Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                            required
                        />
                         {error?.username && (
                        <p className="text-red-600">{error.username[0]}</p>
                    )}
                    </div>

                    <div>
                        <label className="block mb-2 font-medium"> Password </label>

                        <input
                            type="password"
                            placeholder="Enter Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                            required
                        />
                         {error?.password && (
                        <p className="text-red-600">{error.password[0]}</p>
                    )}
                    </div>

                    {/* <div>
                        <label className="block mb-2 font-medium"> Role </label>

                        <select
                            className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
                            value={role}
                            onChange={(e) => setRole(e.target.value)}
                            required
                        >
                            <option value="">Select Role</option>
                            <option value="admin">Admin</option>
                            <option value="staff">Staff</option>
                        </select>
                    </div> */}


                     {success && (
                        <p className="text-green-600">{success.message}</p>
                    )}

                    {error && (
                        <p className="text-red-600">{error.error}</p>
                    )}

                    <button
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-lg"
                        disabled={loading}>
                        {loading ? "Loading..." : "Create Account"}
                    </button>

                </form>

                <p className="text-center mt-6 text-gray-500">
                    Already have an account?
                    <Link
                        to="/login"
                        className="text-orange-600 font-semibold ml-1"
                    >
                        Login
                    </Link>
                </p>

            </div>

        </div>
    );
};

export default Register;