import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "react-hot-toast";
import { ScrollToTop } from "./components/common/ScrollToTop";
import AppLayout from "./layout/AppLayout";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import { AuthProvider } from "./contexts/AuthContext";

// ── Site vitrine ───────────────────────────────────────────────────────────────
const LandingLayout       = lazy(() => import("./pages/Landing/LandingLayout"));
const HomePage            = lazy(() => import("./pages/Landing/HomePage"));
const FonctionnalitesPage = lazy(() => import("./pages/Landing/FonctionnalitesPage"));
const TarifsPage          = lazy(() => import("./pages/Landing/TarifsPage"));
const ContactPage         = lazy(() => import("./pages/Landing/ContactPage"));
const AProposPage         = lazy(() => import("./pages/Landing/AProposPage"));
const OnboardingFlow      = lazy(() => import("./pages/Onboarding/OnboardingFlow"));

// ── ERP ────────────────────────────────────────────────────────────────────────
const Dashboard          = lazy(() => import("./pages/Dashboard/Home"));
const ChantiersListe     = lazy(() => import("./pages/Chantiers/ChantiersListe"));
const ChantierDetail     = lazy(() => import("./pages/Chantiers/ChantierDetail"));
const NouveauChantier    = lazy(() => import("./pages/Chantiers/NouveauChantier"));
const ModifierChantier   = lazy(() => import("./pages/Chantiers/ModifierChantier"));
const DevisListe         = lazy(() => import("./pages/Devis/DevisListe"));
const DevisDetail        = lazy(() => import("./pages/Devis/DevisDetail"));
const NouveauDevis       = lazy(() => import("./pages/Devis/NouveauDevis"));
const SituationsListe    = lazy(() => import("./pages/Situations/SituationsListe"));
const SituationDetail    = lazy(() => import("./pages/Situations/SituationDetail"));
const NouvelleSituation  = lazy(() => import("./pages/Situations/NouvelleSituation"));
const FacturationListe   = lazy(() => import("./pages/Facturation/FacturationListe"));
const FactureDetail      = lazy(() => import("./pages/Facturation/FactureDetail"));
const PointagePage       = lazy(() => import("./pages/Pointage/PointagePage"));
const PlanningPage       = lazy(() => import("./pages/Planning/PlanningPage"));
const AchatsPage         = lazy(() => import("./pages/Achats/AchatsPage"));
const MaterielPage       = lazy(() => import("./pages/Materiel/MaterielPage"));
const RHPage             = lazy(() => import("./pages/RH/RHPage"));
const DocumentsPage      = lazy(() => import("./pages/Documents/DocumentsPage"));
const RapportsPage       = lazy(() => import("./pages/Rapports/RapportsPage"));
const ParametresPage     = lazy(() => import("./pages/Parametres/ParametresPage"));
const ClientsListe       = lazy(() => import("./pages/Clients/ClientsListe"));
const NouveauClient      = lazy(() => import("./pages/Clients/NouveauClient"));
const ModifierClient     = lazy(() => import("./pages/Clients/ModifierClient"));
const ClientDetail       = lazy(() => import("./pages/Clients/ClientDetail"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60 * 1000 },
  },
});

function PageLoader() {
  return (
    <div className="flex h-[60vh] items-center justify-center">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-brand-500 border-t-transparent" />
    </div>
  );
}

function LazyRoute({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoader />}>{children}</Suspense>;
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
      <Router>
        <ScrollToTop />
        <Routes>

          {/* ── Site vitrine public ────────────────────────────────────────── */}
          <Route element={<LazyRoute><LandingLayout /></LazyRoute>}>
            <Route index element={<LazyRoute><HomePage /></LazyRoute>} />
            <Route path="/fonctionnalites" element={<LazyRoute><FonctionnalitesPage /></LazyRoute>} />
            <Route path="/tarifs"          element={<LazyRoute><TarifsPage /></LazyRoute>} />
            <Route path="/contact"         element={<LazyRoute><ContactPage /></LazyRoute>} />
            <Route path="/a-propos"        element={<LazyRoute><AProposPage /></LazyRoute>} />
          </Route>

          {/* ── Onboarding (layout propre, sans navbar/footer vitrine) ────── */}
          <Route path="/demarrer" element={<LazyRoute><OnboardingFlow /></LazyRoute>} />

          {/* ── Auth ──────────────────────────────────────────────────────── */}
          <Route path="/connexion"   element={<SignIn />} />
          <Route path="/inscription" element={<SignUp />} />

          {/* ── ERP protégé ───────────────────────────────────────────────── */}
          <Route element={<ProtectedRoute />}>
            <Route element={<AppLayout />}>
              <Route path="/tableau-de-bord" element={<LazyRoute><Dashboard /></LazyRoute>} />
              <Route path="/chantiers"        element={<LazyRoute><ChantiersListe /></LazyRoute>} />
              <Route path="/chantiers/nouveau" element={<LazyRoute><NouveauChantier /></LazyRoute>} />
              <Route path="/chantiers/:id"          element={<LazyRoute><ChantierDetail /></LazyRoute>} />
              <Route path="/chantiers/:id/modifier" element={<LazyRoute><ModifierChantier /></LazyRoute>} />
              <Route path="/clients"          element={<LazyRoute><ClientsListe /></LazyRoute>} />
              <Route path="/clients/nouveau"  element={<LazyRoute><NouveauClient /></LazyRoute>} />
              <Route path="/devis"            element={<LazyRoute><DevisListe /></LazyRoute>} />
              <Route path="/devis/nouveau"    element={<LazyRoute><NouveauDevis /></LazyRoute>} />
              <Route path="/devis/:id"        element={<LazyRoute><DevisDetail /></LazyRoute>} />
              <Route path="/situations"       element={<LazyRoute><SituationsListe /></LazyRoute>} />
              <Route path="/situations/nouvelle" element={<LazyRoute><NouvelleSituation /></LazyRoute>} />
              <Route path="/situations/:id"   element={<LazyRoute><SituationDetail /></LazyRoute>} />
              <Route path="/facturation"      element={<LazyRoute><FacturationListe /></LazyRoute>} />
              <Route path="/facturation/:id"  element={<LazyRoute><FactureDetail /></LazyRoute>} />
              <Route path="/pointage"         element={<LazyRoute><PointagePage /></LazyRoute>} />
              <Route path="/planning"         element={<LazyRoute><PlanningPage /></LazyRoute>} />
              <Route path="/achats"           element={<LazyRoute><AchatsPage /></LazyRoute>} />
              <Route path="/materiel"         element={<LazyRoute><MaterielPage /></LazyRoute>} />
              <Route path="/rh"              element={<LazyRoute><RHPage /></LazyRoute>} />
              <Route path="/documents"        element={<LazyRoute><DocumentsPage /></LazyRoute>} />
              <Route path="/rapports"         element={<LazyRoute><RapportsPage /></LazyRoute>} />
              <Route path="/parametres"       element={<LazyRoute><ParametresPage /></LazyRoute>} />
            </Route>
          </Route>

          <Route path="*" element={<NotFound />} />
        </Routes>
      </Router>

      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: { fontFamily: "Outfit, sans-serif", fontSize: "14px" },
        }}
      />
      </AuthProvider>
    </QueryClientProvider>
  );
}
