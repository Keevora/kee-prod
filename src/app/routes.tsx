import { createBrowserRouter } from "react-router";
import { LandingPage } from "./pages/LandingPage";
import { OnboardingPage } from "./pages/OnboardingPage";
import { SignUpPage } from "./pages/SignUpPage";
import { OTPPage } from "./pages/OTPPage";
import { PINSetupPage } from "./pages/PINSetupPage";
import { BiometricsPage } from "./pages/BiometricsPage";
import { AppLayout } from "./pages/app/AppLayout";
import { DashboardPage } from "./pages/app/DashboardPage";
import { VaultPage } from "./pages/app/VaultPage";
import { AddVaultItemPage } from "./pages/app/AddVaultItemPage";
import { BeneficiariesPage } from "./pages/app/BeneficiariesPage";
import { TriggersPage } from "./pages/app/TriggersPage";
import { SecurityPage } from "./pages/app/SecurityPage";
import { AuditLogPage } from "./pages/app/AuditLogPage";
import { ClaimPage } from "./pages/ClaimPage";

export const router = createBrowserRouter([
  { path: "/", Component: LandingPage },
  { path: "/onboarding", Component: OnboardingPage },
  { path: "/signup", Component: SignUpPage },
  { path: "/otp", Component: OTPPage },
  { path: "/setup-pin", Component: PINSetupPage },
  { path: "/setup-biometrics", Component: BiometricsPage },
  { path: "/claim", Component: ClaimPage },
  {
    path: "/app",
    Component: AppLayout,
    children: [
      { index: true, Component: DashboardPage },
      { path: "vault", Component: VaultPage },
      { path: "vault/new", Component: AddVaultItemPage },
      { path: "beneficiaries", Component: BeneficiariesPage },
      { path: "triggers", Component: TriggersPage },
      { path: "security", Component: SecurityPage },
      { path: "audit", Component: AuditLogPage },
    ],
  },
]);
