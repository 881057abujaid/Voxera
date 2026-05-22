export const checkPasswordStrength = (password) => {
    return {
        hasUpperCase: /[A-Z]/.test(password),
        hasLowerCase: /[a-z]/.test(password),
        hasNumber: /[0-9]/.test(password),
        hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password),
        hasMinLength: password.length >= 8
    };
};

export const calculateStrength = (checks) => {
    const passedChecks = Object.values(checks).filter(Boolean).length;

    if (passedChecks <= 2) return { label: "Weak", color: "text-red-500" };
    if (passedChecks === 3 || passedChecks === 4) return { label: "Moderate", color: "text-orange-500" };
    return { label: "Strong", color: "text-emerald-500" };
};
