import SiteLayout from "./components/SiteLayout";
import Index from "./pages/Index";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import AffiliateDisclosure from "./pages/AffiliateDisclosure";
import NotFound from "./pages/NotFound";

function getCurrentPath(path?: string) {
  const rawPath =
    path ?? (typeof window !== "undefined" ? window.location.pathname : "/");
  return rawPath.replace(/\/+$/, "") || "/";
}

export default function AppShell({ path }: { path?: string }) {
  const currentPath = getCurrentPath(path);

  let page: React.ReactNode;
  switch (currentPath) {
    case "/":
      page = <Index />;
      break;
    case "/privacy-policy":
      page = <PrivacyPolicy />;
      break;
    case "/terms-of-use":
      page = <TermsOfUse />;
      break;
    case "/affiliate-disclosure":
      page = <AffiliateDisclosure />;
      break;
    default:
      page = <NotFound path={currentPath} />;
  }

  return <SiteLayout path={currentPath}>{page}</SiteLayout>;
}
