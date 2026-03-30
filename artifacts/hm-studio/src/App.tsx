import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import Gallery from "@/pages/Gallery";
import Services from "@/pages/Services";
import Pricing from "@/pages/Pricing";
import Contact from "@/pages/Contact";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/services" component={Services} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/contact" component={Contact} />
      <Route component={NotFound} />
    </Switch>
  );
}

export default App;
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>

        <Toaster />

        <a
        href="https://m.me/hmweddingstudio"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-blue-600 w-14 h-14 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition"
        >
        <svg
        xmlns="http://www.w3.org/2000/svg"
        width="26"
        height="26"
        fill="white"
        viewBox="0 0 24 24"
        >
        <path d="M12 2C6.477 2 2 6.145 2 11.25c0 2.904 1.466 5.495 3.75 7.199V22l3.094-1.695c.985.273 2.03.42 3.156.42 5.523 0 10-4.145 10-9.25S17.523 2 12 2zm1.062 12.094l-2.594-2.77-4.968 2.77 5.468-5.813 2.594 2.77 4.968-2.77-5.468 5.813z"/>
        </svg>
        </a>
        <a
          href="tel:0975599316"
          style={{
            position: "fixed",
            bottom: "95px",
            right: "20px",
            zIndex: 999,
          }}
        >
          <div className="call-wrapper">
            <img
              src="https://cdn-icons-png.flaticon.com/512/455/455705.png"
              className="call-icon"
            />
          </div>
        </a>
      </TooltipProvider>
    </QueryClientProvider>
  );
}
