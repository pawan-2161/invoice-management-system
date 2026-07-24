import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { loginSuccess } from "../../redux/authSlice";
import { loginUser, getProfile } from "../../services/authService";
import { validateLogin } from "../../utils/validation";

export default function LoginForm() {

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();
    const dispatch = useDispatch();

const handleChange = (e) => {
    setForm({
        ...form,
        [e.target.name]: e.target.value,
    });
};
const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors = validateLogin(form);

    if (Object.keys(validationErrors).length > 0) {
        setErrors(validationErrors);
        return;
    }

    try {
        setLoading(true);

        console.log(form);

        const tokens = await loginUser(form);

        console.log(tokens);

        localStorage.setItem("access", tokens.access);
        localStorage.setItem("refresh", tokens.refresh);

        const profile = await getProfile();

        dispatch(loginSuccess({
            user: profile,
            access: tokens.access,
            refresh: tokens.refresh,
        }));

        navigate("/dashboard");

    } catch (err) {

        console.log(err.response?.data);

        alert(
            err.response?.data?.detail ||
            JSON.stringify(err.response?.data) ||
            "Login Failed"
        );

    } finally {
        setLoading(false);
    }
};

    return (
            <div className="min-h-screen bg-slate-100 flex justify-center items-center">
            <div className="bg-white rounded-xl shadow-xl p-8 w-full max-w-md">
            <h1 className="text-3xl font-bold text-center mb-8">
                  Welcome Back 👋
            </h1>
            <form onSubmit={handleSubmit}>
            <div className="mb-5">
            <label>Email</label>
            <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 mt-2"
            />
            <p className="text-red-500 text-sm">
                 {errors.email}
            </p>
            </div>
            <div className="mb-5">
            <label>Password</label>
            <div className="relative">
            <input
                    type={showPassword ? "text":"password"}
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    className="w-full border rounded-lg p-3 mt-2"
            />

            <button
                type="button"
                onClick={()=>
                setShowPassword(!showPassword)
                }
                className="absolute right-3 top-5"
            >
            {
            showPassword ?
            <EyeOff size={20}/>
            :
            <Eye size={20}/>
            }
            </button>
            </div>
            <p className="text-red-500 text-sm">
                     {errors.password}
            </p>
            </div>
            <button
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3"
            >
            {
                loading ?
                "Logging..."
                :
                "Login"
            }
            </button>
            </form>
            </div>
            </div>
            )
}