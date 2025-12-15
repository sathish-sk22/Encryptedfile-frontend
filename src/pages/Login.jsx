import axios from "axios";
import {useState} from "react";
import {useNavigate} from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();
    const [data, setData] = useState({
        username: "",
        password: ""
    });

    const login = async () => {
        try {
            const res = await axios.post("http://localhost:8080/auth/login", data);
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", data.username);
            navigate("/dashboard");
        } catch {
            alert("Login failed");
        }
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="w-80 p-6 shadow rounded">
                <h2 className="text-xl mb-4">Login</h2>

                <input className="input" placeholder="Username"
                       onChange={e => setData({...data, username: e.target.value})}/>
                <input className="input" type="password" placeholder="Password"
                       onChange={e => setData({...data, password: e.target.value})}/>

                <button onClick={login}
                        className="w-full bg-indigo-600 text-white py-2 rounded mt-3">
                    Login
                </button>
            </div>
        </div>
    );
}
