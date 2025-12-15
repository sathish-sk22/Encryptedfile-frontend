import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup() {
    const navigate = useNavigate();
    const [data, setData] = useState({
        username: "",
        email: "",
        password: ""
    });

    const signup = async () => {
        try {
            
            await axios.post("http://localhost:8080/auth/signup", data);

            
            await axios.post(
                "http://localhost:8080/auth/request-otp",
                null,
                {
                    params: {
                        usernameOrEmail: data.username
                    }
                }
            );

           
            navigate("/verify-otp", {
                state: { username: data.username }
            });

        } catch (e) {
            console.error(e);
            alert(e.response?.data || "Signup failed");
        }
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="w-80 p-6 shadow rounded">
                <h2 className="text-xl mb-4">Signup</h2>

                <input
                    className="input"
                    placeholder="Username"
                    onChange={e => setData({ ...data, username: e.target.value })}
                />

                <input
                    className="input"
                    placeholder="Email"
                    onChange={e => setData({ ...data, email: e.target.value })}
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Password"
                    onChange={e => setData({ ...data, password: e.target.value })}
                />

                <button
                    onClick={signup}
                    className="w-full bg-blue-600 text-white py-2 rounded mt-3"
                >
                    Signup
                </button>
            </div>
        </div>
    );
}
