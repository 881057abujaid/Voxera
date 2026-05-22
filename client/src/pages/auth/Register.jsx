import { useState } from "react";
import toast from "react-hot-toast";
import useAuth from "../../hooks/useAuth";
import { Eye, EyeOff } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../../services/auth.service";
import PasswordStrength from "../../components/auth/PasswordStrength";
import Input from "../../components/ui/Input";

const Register = () => {
    const { loading, setLoading } = useAuth();
    const navigate = useNavigate();

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [formData, setFormData] = useState({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        try {
            setLoading(true);
            await registerUser(formData);
            toast.success("Account created successfully");
            navigate("/login");
        } catch (error) {
            toast.error(error.response?.data?.message || "Failed to register");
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
                <h1 className="text-4xl font-black tracking-tight">Join Voxera</h1>
                <p className="mt-3 text-zinc-400">Create your account and connet with communities.</p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
                <Input
                    type="text"
                    placeholder="Username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                />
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
                {formData.password.length > 0 && (
                    <PasswordStrength password={formData.password} />
                )}
                <div className="relative">
                    <Input
                        type={showConfirmPassword ? "text" : "password"}
                        placeholder="Confirm Password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleChange}
                    />
                    <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500"
                    >
                        {showConfirmPassword ? (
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
                            <span>Creating Account...</span>
                        </div>
                    ) : "Create Account"}
                </button>
            </form>

            {/* Footer */}
            <div className="text-center mt-6">
                <p className="text-zinc-500 text-sm">
                    Already have an account?
                    <Link to="/login" className="text-violet-400 ml-1.5 cursor-pointer hover:text-cyan-400 transition-colors duration-300 font-medium">
                        Sign in now
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
