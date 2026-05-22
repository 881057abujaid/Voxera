import Sidebar from "../components/layout/Sidebar";
import Topbar from "../components/layout/Topbar";
import MobileNav from "../components/layout/MobileNav";

const AppShell = ({ children }) => {
    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="lg:ml-72 min-h-screen">
                <Topbar />
                <main className="px-4 sm:px-6 lg:px-10 py-6">
                    {children}
                </main>
            </div>

            {/* Mobile Navigation */}
            <MobileNav />
        </div>
    );
};

export default AppShell;