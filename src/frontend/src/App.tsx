import { Toaster } from "@/components/ui/sonner";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { AdminPage } from "./pages/AdminPage";
import { CommunityPage } from "./pages/CommunityPage";
import { DashboardPage } from "./pages/DashboardPage";
import { FoodStopsPage } from "./pages/FoodStopsPage";
import { HomePage } from "./pages/HomePage";
import { HomestaysPage } from "./pages/HomestaysPage";
import { LoginPage } from "./pages/LoginPage";
import { PostTripPage } from "./pages/PostTripPage";
import { ProfilePage } from "./pages/ProfilePage";
import { ProjectReportPage } from "./pages/ProjectReportPage";
import { SafetyPage } from "./pages/SafetyPage";
import { TripDetailPage } from "./pages/TripDetailPage";
import { TripsPage } from "./pages/TripsPage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/trips" element={<TripsPage />} />
          <Route path="/trips/:id" element={<TripDetailPage />} />
          <Route path="/post-trip" element={<PostTripPage />} />
          <Route path="/profile/:id" element={<ProfilePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/homestays" element={<HomestaysPage />} />
          <Route path="/food-stops" element={<FoodStopsPage />} />
          <Route path="/safety" element={<SafetyPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/project-report" element={<ProjectReportPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Toaster />
      </div>
    </BrowserRouter>
  );
}
