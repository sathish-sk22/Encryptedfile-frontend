import {BrowserRouter, Routes, Route, Navigate} from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import VerifyOtp from "./pages/Verifyotp";
import Dashboard from "./pages/Dashboard";
import Menubar from "./pages/Menubar";

export default function App() {
    const token = localStorage.getItem("token");

    return (
        <BrowserRouter>
          <Menubar />
            <Routes>
                <Route path="/" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/verify-otp" element={<VerifyOtp />} />
                <Route
                    path="/dashboard"
                    element={token ? <Dashboard /> : <Navigate to="/login" />}
                />
            </Routes>
        </BrowserRouter>
    );
}
