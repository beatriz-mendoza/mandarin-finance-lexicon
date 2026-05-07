import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";

import Home from "@/pages/home";
import Flashcards from "@/pages/flashcards";
import Quiz from "@/pages/quiz";
import Match from "@/pages/match";
import Words from "@/pages/words";
import Phrases from "@/pages/phrases";
import Simulations from "@/pages/simulations";
import Review from "@/pages/review";
import Tones from "@/pages/tones";
import Analytics from "@/pages/analytics";

const queryClient = new QueryClient();

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/flashcards" component={Flashcards} />
        <Route path="/quiz" component={Quiz} />
        <Route path="/match" component={Match} />
        <Route path="/words" component={Words} />
        <Route path="/phrases" component={Phrases} />
        <Route path="/simulations" component={Simulations} />
        <Route path="/review" component={Review} />
        <Route path="/tones" component={Tones} />
        <Route path="/analytics" component={Analytics} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
