import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import PreCheck from "./pages/PreCheck";
import FailoverConfig from "./pages/FailoverConfig";
import ValidateArchitecture from "./pages/ValidateArchitecture";
import Test from "./pages/Test";
import StandbyPage from "./pages/StandbyPage";
import Dashboard from "./pages/Dashboard";
import ServerMigration from "./pages/ServerMigration";
import ServerMigration2 from "./pages/ServerMigration2";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PreCheck />} />
          <Route path="/troubleshoot" element={<Index />} />
          <Route path="/failover" element={<FailoverConfig />} />
          <Route
            path="/validate-architecture"
            element={<ValidateArchitecture />}
          />
          <Route path="/test" element={<Test />} />
          <Route path="/standby" element={<StandbyPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/server-migration" element={<ServerMigration />} />
          <Route path="/server-migration2" element={<ServerMigration2 />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
