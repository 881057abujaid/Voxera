const AuthLayout = ({ children }) => {
    return (
        <div className="min-h-screen bg-zinc-950 text-white relative overflow-hidden flex items-center justify-center px-4">
            {/* Background Glow */}
            <div className="absolute top-[-120px] left-[120px] w-[320px] h-[320px] bg-cyan-500/20 blur-[120px] rounded-full" />
            <div className="absolute bottom-[-120px] right-[120px] w-[320px] h-[320px] bg-violet-500/20 blur-[120px] rounded-full" />
            {/* Content */}
            <div className="relative z-10 w-full max-w-md">
                {children}
            </div>
        </div>
    )
}

export default AuthLayout;