import { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        username: "emailys",
        password: "emailyspass",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const result = await dispatch(login(form));

        if(result.meta.requestStatus === "fulfiled") {
            navigate("/products");
        }
    };

    return (
        <div>
            <h1>Login</h1>

            <form onSubmit={handleSubmit}>
                <input type="text"
                placeholder="Username"
                value={form.username}
                onChange={(e) => 
                    setForm({ ...form, username: e.target.value})
                }
                />

                <input
                type="password"
                placeholder="Password"
                value={form.password}
                onChange={(e) => 
                    setForm({ ...form, password: e.target.value})
                }
                />

                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;