import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import SubjectsLessons from "@/pages/SubjectsLessons";
import QuestionBank from "@/pages/QuestionBank";
import TutorHelper from "@/pages/TutorHelper";
import Dashboard from "@/pages/Dashboard";
import Community from "@/pages/Community";
import Profile from "@/pages/Profile";
import LandingPage from "@/pages/LandingPage";
import CreateAccount from "@/pages/CreateAccount";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/landing" component={LandingPage} />
      <Route path="/signup" component={CreateAccount} />
      <Route path="/" component={SubjectsLessons} />
      <Route path="/questions" component={QuestionBank} />
      <Route path="/tutor" component={TutorHelper} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/community" component={Community} />
      <Route path="/profile" component={Profile} />
      <Route component={NotFound} />
    </Switch>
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
