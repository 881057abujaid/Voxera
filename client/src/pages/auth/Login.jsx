import Input from "../../components/ui/Input";
import { useState } from "react";
import toast from "react-hot-toast";
import { loginUser } from "../../services/auth.service";
import useAuth from "../../hooks/useAuth";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const { setToken, setUser, loading, setLoading } = useAuth();
    const navigate = useNavigate();
    const [formData, setformData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setformData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setLoading(true);
            const data = await loginUser(formData);
            localStorage.setItem("accessToken", data.accessToken);
            setToken(data.accessToken);
            setUser(data.user);
            toast.success("Logged in successfully.");
            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to login");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-zinc-900/70 backdrop-blur-xl border border-zinc-800 rounded-[30px] p-8 shadow-2xl">
            {/* Logo */}
            <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-xl overflow-hidden mb-5 bg-gradient-to-r from-cyan-400 to-violet-500">
                    <img src="/logo.png" alt="VOXERA" className="w-full h-full object-cover scale-95 rounded-xl" />
                </div>
                <h1 className="text-4xl font-black tracking-tight">Welcome Back</h1>
                <p className="mt-3 text-zinc-400">Continue your journey with Voxera.</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
                <Input
                    type="email"
                    placeholder="Email Address"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                />
                <div className="relative">
                    <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    >
                        {showPassword ? (
                            <EyeOff size={18} />
                        ) : (
                            <Eye size={18} />
                        )}
                    </button>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="h-14 rounded-2xl bg-gradient-to-r from-cyan-400 to-violet-500 text-black font-bold mt-2 hover:opacity-90 transition-opacity cursor-pointer flex items-center justify-center"
                >
                    {loading ? (
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
                            <span>Signing in...</span>
                        </div>
                    ) : "Sign In"}
                </button>
            </form>

            {/* Footer */}
            <div className="text-center mt-6">
                <p className="text-zinc-500 text-sm">
                    Don't have an account? 
                    <Link to="/register" className="text-violet-400 ml-2 cursor-pointer hover:text-cyan-400 transition-colors duration-300">
                        Create one
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;