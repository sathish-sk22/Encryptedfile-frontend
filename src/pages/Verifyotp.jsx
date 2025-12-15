import axios from "axios";
import {useLocation, useNavigate} from "react-router-dom";
import {useState} from "react";

export default function VerifyOtp() {
    const {state} = useLocation();
    const navigate = useNavigate();
    const [code, setCode] = useState("");

    const verifyOtp = async () => {
        try {
            const res = await axios.post(
                `http://localhost:8080/auth/verify-otp?username=${state.username}&code=${code}`
            );
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", state.username);
            navigate("/dashboard");
        } catch {
            alert("Invalid OTP");
        }
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="w-72 p-6 shadow rounded">
                <h2 className="text-lg mb-3">Verify OTP</h2>

                <input className="input" placeholder="Enter OTP"
                       onChange={e => setCode(e.target.value)}/>

                <button onClick={verifyOtp}
                        className="w-full bg-green-600 text-white py-2 rounded mt-3">
                    Verify
                </button>
            </div>
        </div>
    );
}
