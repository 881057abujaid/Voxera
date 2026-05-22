import { Toaster } from "react-hot-toast";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
    return (
        <>
            <Toaster position="top-right" toastOptions={{
                style: {
                    background: "#18181b",
                    color: "#fafafa",
                    border: "1px solid #27272a"
                },
                error: {
                    icon: "❌",
                    style: {
                        border: "1px solid #ef4444"
                    }
                },
                success: {
                    icon: "✅",
                    style: {
                        border: "1px solid #22c55e"
                    }
                },
                loading: {
                    icon: "⏳",
                    style: {
                        border: "1px solid #f59e0b"
                    }
                }
            }} />
            <AppRoutes />
        </>
    );
};

export default App;