import { Check, X } from "lucide-react";
import { checkPasswordStrength, calculateStrength } from "../../utils/passwordStrength";

const PasswordStrength = ({ password, }) => {
    if (!password) return;

    const checks = checkPasswordStrength(password);
    const strenth = calculateStrength(checks);

    const rules = [
        {
            label: "At least one Uppercase letter",
            passed: checks.hasUpperCase,
        },
        {
            label: "At least one lowercase letter",
            passed: checks.hasLowerCase,
        },
        {
            label: "At least one number",
            passed: checks.hasNumber,
        },
        {
            label: "At least one special character",
            passed: checks.hasSpecialChar,
        },
        {
            label: "At least 8 characters",
            passed: checks.hasMinLength,
        }
    ];

    return (
        <div className="nt-4 rounded-2xl border border-zinc-800 bg-zinc-900/80 p-5">
            {/* Strength Header */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-zinc-400">Password Strength</p>
                <span
                    className={`text-sm font-semibold ${strenth.label === "Weak" ? "text-red-500" : strenth.label === "Modetate" ? "text-orange-500" : "text-emerald-500"}`}
                >
                    {strenth.label}
                </span>
            </div>
            {/* Strength Bar */}
            <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden mb-5">
                <div
                    className={`h-full rounded-full transition-all duration-300 ${strenth.color}`}
                    style={{
                        width: `${(
                            Object.values(checks).filter(Boolean).length / 5
                        ) * 100}%`,
                    }}
                />
            </div>
            {/* Rules */}
            <div className="flex flex-col gap-3">
                {rules.map((rule, index) => (
                    <div
                        key={index}
                        className="flex items-center gap-3 text-sm"
                    >
                        {rule.passed ? (
                            <Check size={16} className="text-emerald-500" />
                        ) : (
                            <X size={16} className="text-red-500" />
                        )}
                        <span
                            className={`transition-all duration-300 ${rule.passed ? "text-emerald-500" : "text-zinc-500"}`}
                        >
                            {rule.label}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PasswordStrength;
