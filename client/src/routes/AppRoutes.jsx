import { Routes, Route } from "react-router-dom";
import AppShell from "../layouts/AppShell";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import HomeFeed from "../pages/feed/HomeFeed";
import ProfilePage from "../pages/profile/ProfilePage";
import MessagesPage from "../pages/messages/MessagesPage";
import ProtectedRoutes from "./ProtectedRoutes";
import SinglePostPage from "../pages/feed/SinglePostPage";
import CommunityPage from "../pages/community/CommunityPage";
import SearchPage from "../pages/search/SearchPage";
import SavedPostsPage from "../pages/feed/SavedPostsPage";
import TrendingPage from "../pages/feed/TrendingPage";
import NotificationsPage from "../pages/notifications/NotificationsPage";
import ExploreCommunitiesPage from "../pages/community/ExploreCommunitiesPage";
import PublicProfilePage from "../pages/profile/PublicProfilePage";

const AppRoutes = () => {
    return (
        <Routes>
            {/* Main App */}
            <Route path="/" element={
                <ProtectedRoutes>
                    <AppShell>
                        <HomeFeed />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Profile */}
            <Route path="/profile" element={
                <ProtectedRoutes>
                    <AppShell>
                        <ProfilePage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Public Profile */}
            <Route path="/profile/:username" element={
                <ProtectedRoutes>
                    <AppShell>
                        <PublicProfilePage />
                    </AppShell>
                </ProtectedRoutes>
            } />
            {/* Messages */}
            <Route path="/messages" element={
                <ProtectedRoutes>
                    <AppShell>
                        <MessagesPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Auth */}
            <Route path="/login" element={
                <AuthLayout>
                    <Login />
                </AuthLayout>
            }
            />
            {/* Register */}
            <Route path="/register" element={
                <AuthLayout>
                    <Register />
                </AuthLayout>
            }
            />
            {/* Single Post */}
            <Route path="/post/:postId" element={
                <ProtectedRoutes>
                    <AppShell>
                        <SinglePostPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Community */}
            <Route path="/c/:name" element={
                <ProtectedRoutes>
                    <AppShell>
                        <CommunityPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Search */}
            <Route path="/search" element={
                <ProtectedRoutes>
                    <AppShell>
                        <SearchPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Saved */}
            <Route path="/saved" element={
                <ProtectedRoutes>
                    <AppShell>
                        <SavedPostsPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Trending */}
            <Route path="/trending" element={
                <ProtectedRoutes>
                    <AppShell>
                        <TrendingPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Notifications */}
            <Route path="/notifications" element={
                <ProtectedRoutes>
                    <AppShell>
                        <NotificationsPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
            {/* Explore Communities */}
            <Route path="/communities" element={
                <ProtectedRoutes>
                    <AppShell>
                        <ExploreCommunitiesPage />
                    </AppShell>
                </ProtectedRoutes>
            }
            />
        </Routes>
    );
};

export default AppRoutes;