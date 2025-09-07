import { Route, Switch } from "wouter";
import { Layout } from "./components/Layout";
import { LandingPage } from "./pages/LandingPage";
import { Dashboard } from "./pages/Dashboard";
import { PricingPage } from "./pages/PricingPage";
import { LoginPage } from "./pages/LoginPage";

function App() {
  return (
    <Switch>
      <Route path="/login" component={LoginPage} />

      <Route path="/dashboard">
        <Layout variant="app">
          <Dashboard />
        </Layout>
      </Route>

      {/* All other pages use the marketing layout */}
      <Route>
        <Layout variant="marketing">
          <Switch>
            <Route path="/" component={LandingPage} />
            <Route path="/pricing" component={PricingPage} />
            {/* A simple 404 page */}
            <Route>
              <div className="flex flex-col items-center justify-center min-h-screen text-white text-center p-4">
                <h1 className="text-6xl font-bold">404</h1>
                <p className="text-2xl mt-4">Page Not Found</p>
              </div>
            </Route>
          </Switch>
        </Layout>
      </Route>
    </Switch>
  );
}

export default App;
