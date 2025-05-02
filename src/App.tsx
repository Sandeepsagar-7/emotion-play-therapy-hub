
import React from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Header from "./components/common/Header";
import LoginForm from "./components/auth/LoginForm";
import TherapistDashboard from "./components/dashboard/TherapistDashboard";
import ChildDashboard from "./components/dashboard/ChildDashboard";
import GameSelection from "./components/games/GameSelection";
import MemoryGame from "./components/games/MemoryGame";
import SpellBeeGame from "./components/games/SpellBeeGame";
import WordPlayGame from "./components/games/WordPlayGame";
import SoundMatchGame from "./components/games/SoundMatchGame";
import WordScrambleGame from "./components/games/WordScrambleGame";
import RhymeTimeGame from "./components/games/RhymeTimeGame";
import ArtStudio from "./components/games/ArtStudio";
import PuzzleWorld from "./components/games/PuzzleWorld";
import PerformanceTracker from "./components/performance/PerformanceTracker";
import TherapistChildView from "./components/therapist/TherapistChildView";
import TherapistReports from "./components/therapist/TherapistReports";
import TherapistSessions from "./components/therapist/TherapistSessions";
import TherapistSchedule from "./components/therapist/TherapistSchedule";
import TherapistGameStats from "./components/therapist/TherapistGameStats";
import ChildHistory from "./components/child/ChildHistory";
import ChildProfileRoute from "./routes/ChildProfileRoute";

const queryClient = new QueryClient();

// Route guard for authenticated routes
const ProtectedRoute = ({ 
  children, 
  allowedRoles,
}: { 
  children: React.ReactNode, 
  allowedRoles?: string[]
}) => {
  const { user, isAuthenticated } = useAuth();
  
  // Not authenticated
  if (!isAuthenticated) {
    console.log("User not authenticated, redirecting to login");
    return <Navigate to="/login" />;
  }
  
  // Role check
  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    console.log(`User role ${user.role} not allowed, redirecting to home`);
    return <Navigate to="/" />;
  }
  
  return <>{children}</>;
};

// Layout with Header
const MainLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        {children}
      </main>
    </div>
  );
};

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Index />} />
    <Route path="/login" element={<MainLayout><LoginForm /></MainLayout>} />
    
    {/* Therapist Routes */}
    <Route 
      path="/therapist" 
      element={
        <ProtectedRoute allowedRoles={['therapist']}>
          <MainLayout>
            <TherapistDashboard />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/therapist/child/:childId" 
      element={
        <ProtectedRoute allowedRoles={['therapist']}>
          <MainLayout>
            <TherapistChildView />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/therapist/reports" 
      element={
        <ProtectedRoute allowedRoles={['therapist']}>
          <MainLayout>
            <TherapistReports />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/therapist/sessions" 
      element={
        <ProtectedRoute allowedRoles={['therapist']}>
          <MainLayout>
            <TherapistSessions />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/therapist/schedule" 
      element={
        <ProtectedRoute allowedRoles={['therapist']}>
          <MainLayout>
            <TherapistSchedule />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/therapist/game-stats" 
      element={
        <ProtectedRoute allowedRoles={['therapist']}>
          <MainLayout>
            <TherapistGameStats />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    {/* Child Routes */}
    <Route 
      path="/child" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <ChildDashboard />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/child/profile" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <ChildProfileRoute />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/games" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <GameSelection />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/games/memory-match" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <MemoryGame />
          </MainLayout>
        </ProtectedRoute>
      } 
    />

    <Route 
      path="/games/spell-bee" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <SpellBeeGame />
          </MainLayout>
        </ProtectedRoute>
      } 
    />

    <Route 
      path="/games/word-play" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <WordPlayGame />
          </MainLayout>
        </ProtectedRoute>
      } 
    />

    <Route 
      path="/games/sound-match" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <SoundMatchGame />
          </MainLayout>
        </ProtectedRoute>
      } 
    />

    <Route 
      path="/games/word-scramble" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <WordScrambleGame />
          </MainLayout>
        </ProtectedRoute>
      } 
    />

    <Route 
      path="/games/rhyme-time" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <RhymeTimeGame />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/games/art-studio" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <ArtStudio />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/games/puzzle-world" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <PuzzleWorld />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/child/progress" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <PerformanceTracker />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    <Route 
      path="/child/history" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <ChildHistory />
          </MainLayout>
        </ProtectedRoute>
      } 
    />
    
    {/* Catch-all route */}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
