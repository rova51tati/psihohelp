import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";

const NotFound = lazy(() => import("./pages/NotFound"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const BookingConfirmation = lazy(() => import("./pages/BookingConfirmation"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const TestsPage = lazy(() => import("./pages/TestsPage"));
const QidsTestPage = lazy(() => import("./pages/QidsTestPage"));
const RosenbergTestPage = lazy(() => import("./pages/RosenbergTestPage"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/acasa" element={<Index />} />
            <Route path="/despre" element={<Index />} />
            <Route path="/contact" element={<Index />} />
            <Route path="/servicii" element={<Index />} />
            <Route path="/servicii/:slug" element={<ServicePage />} />
            <Route path="/rezervare" element={<BookingPage />} />
            <Route path="/rezervare/confirmare" element={<BookingConfirmation />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/politica-confidentialitate" element={<PrivacyPolicy />} />
            <Route path="/termeni-si-conditii" element={<TermsConditions />} />
            <Route path="/teste" element={<TestsPage />} />
            <Route path="/teste/qids-sr16" element={<QidsTestPage />} />
            <Route path="/teste/rosenberg" element={<RosenbergTestPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
