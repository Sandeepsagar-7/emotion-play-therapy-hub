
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
import PerformanceTracker from "./components/performance/PerformanceTracker";

const queryClient = new QueryClient();

// Route guard for authenticated routes
const ProtectedRoute = ({ 
  children, 
  allowedRoles,
}: { 
  children: React.ReactNode, 
  allowedRoles?: string[]
}) => {
  const { currentUser, isAuthenticated, isLoading } = useAuth();
  
  // Show nothing while checking auth
  if (isLoading) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>;
  }
  
  // Not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }
  
  // Role check
  if (allowedRoles && !allowedRoles.includes(currentUser?.role)) {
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
      path="/child/progress" 
      element={
        <ProtectedRoute allowedRoles={['child']}>
          <MainLayout>
            <PerformanceTracker />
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
