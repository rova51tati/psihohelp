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
const BookingSuccess = lazy(() => import("./pages/BookingSuccess"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsConditions = lazy(() => import("./pages/TermsConditions"));
const TestsPage = lazy(() => import("./pages/TestsPage"));
const QidsTestPage = lazy(() => import("./pages/QidsTestPage"));
const RosenbergTestPage = lazy(() => import("./pages/RosenbergTestPage"));
const Gad7TestPage = lazy(() => import("./pages/Gad7TestPage"));
const AuditTestPage = lazy(() => import("./pages/AuditTestPage"));
const TipiTestPage = lazy(() => import("./pages/TipiTestPage"));
const MiniIpipTestPage = lazy(() => import("./pages/MiniIpipTestPage"));
const RelationalTestPage = lazy(() => import("./pages/RelationalTestPage"));
const EmailPreview = lazy(() => import("./pages/EmailPreview"));
const PostPage = lazy(() => import("./pages/PostPage"));
const JocuriPsihologicePage = lazy(() => import("./pages/JocuriPsihologicePage"));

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
            <Route path="/servicii/:slug/:postId" element={<PostPage />} />
            <Route path="/rezervare" element={<BookingPage />} />
            <Route path="/rezervare/confirmare" element={<BookingConfirmation />} />
            <Route path="/rezervare/succes" element={<BookingSuccess />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/politica-confidentialitate" element={<PrivacyPolicy />} />
            <Route path="/termeni-si-conditii" element={<TermsConditions />} />
            <Route path="/teste" element={<TestsPage />} />
            <Route path="/teste/qids-sr16" element={<QidsTestPage />} />
            <Route path="/teste/rosenberg" element={<RosenbergTestPage />} />
            <Route path="/teste/gad-7" element={<Gad7TestPage />} />
            <Route path="/teste/audit" element={<AuditTestPage />} />
            <Route path="/teste/tipi" element={<TipiTestPage />} />
            <Route path="/teste/mini-ipip" element={<MiniIpipTestPage />} />
            <Route path="/teste/scala-relationala" element={<RelationalTestPage />} />
            <Route path="/admin/email-preview" element={<EmailPreview />} />
            <Route path="/jocuri-psihologice" element={<JocuriPsihologicePage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
