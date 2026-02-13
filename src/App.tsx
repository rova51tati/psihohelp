import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import ServicePage from "./pages/ServicePage";
import BookingPage from "./pages/BookingPage";
import BookingConfirmation from "./pages/BookingConfirmation";
import AdminPage from "./pages/AdminPage";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import TestsPage from "./pages/TestsPage";
import QidsTestPage from "./pages/QidsTestPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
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
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
