import React, { useState } from "react";
import "./Login.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState({});
    const [showPassword, setShowPassword] = useState(false);
    const [darkMode, setDarkMode] = useState(false);

    const validate = () => {
        let newErrors = {};

        if (!email) {
            newErrors.email = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            newErrors.email = "Invalid email";
        }

        if (!password) {
            newErrors.password = "Password is required";
        } else if (password.length < 6) {
            newErrors.password = "Min 6 characters";
        }

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            toast.success("Login Successful 🚀");
        } else {
            toast.error("Fix errors first ⚠️");
        }

        setEmail("");
        setPassword("");
        setErrors({});
    };

    return (
        <div className={`container ${darkMode ? "dark" : ""}`}>


            <button className="toggle-btn" onClick={() => setDarkMode(!darkMode)}>
                {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>

            <form className="form" onSubmit={handleSubmit}>
                <h2>Welcome Back 👋</h2>

                {/* Email */}
                <div className="input-group">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={errors.email ? "input error-border" : "input"}
                    />
                    <label>Email</label>
                </div>
                {errors.email && <p className="error-text">{errors.email}</p>}

                {/* Password */}
                <div className="input-group">
                    <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className={errors.password ? "input error-border" : "input"}
                    />
                    <label>Password</label>

                    {/* 👁️ Toggle */}
                    <span
                        className="eye"
                        onClick={() => setShowPassword(!showPassword)}
                    >
                        {showPassword ? "🙈" : "👁️"}
                    </span>
                </div>
                {errors.password && <p className="error-text">{errors.password}</p>}

                <button className="btn">Login</button>
            </form>

            <ToastContainer position="top-right" autoClose={2000} />
        </div>
    );
};

export default Login;