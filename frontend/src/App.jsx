import { useEffect, useRef, useState } from "react";
import FarMeHome from "./pages/home/home";
import FarMeDashboard from "./pages/dashboard/dashboard";
import FarMeLibrary from "./pages/library/library";
import Register from "./pages/register/register";
import Login from "./pages/login/login";
import ForgotPassword from "./pages/forgot-password/forgot-password";
import ResetPassword from "./pages/reset-password/reset-password";
import VerifyEmail from "./pages/verify-email/verify-email";
import Settings from "./pages/settings/settings";
import BgmPlayer from "./components/BgmPlayer";
import { getUser } from "./services/farmeApi";
import { getCachedSlotCount, clearCachedSlotCount } from "./utils/slotCount";

const PUBLIC_PAGES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-email",
];

function PageSkeleton() {
  const count = getCachedSlotCount();
  return (
    <div className="min-h-screen bg-[#F1E7D2] p-3 sm:p-5 flex flex-col gap-4" aria-busy="true">
      <span className="sr-only">Loading</span>
      <span className="fm-bone" aria-hidden="true" style={{ height: "2.25rem", width: "12rem" }} />
      <div className="grid gap-4" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))" }}>
        {Array.from({ length: count }, (_, i) => (
          <div
            key={i}
            aria-hidden="true"
            className="bg-white border-[3px] border-[#202808] rounded-xl overflow-hidden"
          >
            <span className="fm-bone fm-bone--thumb" />
            <div className="p-3 flex flex-col gap-2">
              <span className="fm-bone fm-bone--title" />
              <span className="fm-bone fm-bone--line" />
              <span className="fm-bone fm-bone--line" style={{ width: "55%" }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}


const AUTH_KEY = "fm-signed-in";
const wasSignedIn = () => {
  try {
    return sessionStorage.getItem(AUTH_KEY) === "1";
  } catch {
    return false;
  }
};
const rememberSignedIn = (on) => {
  try {
    if (on) sessionStorage.setItem(AUTH_KEY, "1");
    else {
      sessionStorage.removeItem(AUTH_KEY);
      clearCachedSlotCount();
    }
  } catch {
    
  }
};

function AppRoutes({ path, onAuth }) {
  const [status, setStatus] = useState(wasSignedIn() ? "authenticated" : "checking");
  const confirmedRef = useRef(false); 

  useEffect(() => {
    if (PUBLIC_PAGES.some((page) => path.startsWith(page))) {
      setStatus("authenticated");
      confirmedRef.current = false; 
      rememberSignedIn(false);
      onAuth(false);

      if (path.startsWith("/login") || path.startsWith("/register")) {
        let stillHere = true;
        getUser()
          .then(() => {
            if (stillHere) window.location.replace("/home");
          })
          .catch(() => {
            return;
          });
        return () => {
          stillHere = false;
        };
      }

      return;
    }

    if (confirmedRef.current) {
      onAuth(true);
      return;
    }

    if (wasSignedIn()) onAuth(true); 

    let active = true;

    getUser()
      .then(() => {
        if (!active) return;
        setStatus("authenticated");
        confirmedRef.current = true;
        rememberSignedIn(true);
        onAuth(true); 
      })
      .catch((error) => {
        if (!active) return;

        if (error.status === 401) {
          rememberSignedIn(false);
          window.location.replace("/login");
          return;
        }

        setStatus("error");
      });

    return () => {
      active = false;
    };
  }, [path]);

  if (path.startsWith("/register")) return <Register />;
  if (path.startsWith("/login")) return <Login />;
  if (path.startsWith("/forgot-password")) return <ForgotPassword />;
  if (path.startsWith("/reset-password")) return <ResetPassword />;
  if (path.startsWith("/verify-email")) return <VerifyEmail />;

  if (status === "checking") {
    return <PageSkeleton />;
  }

  if (status === "error") {
    return <div>Unable to verify your login session. Please refresh the page.</div>;
  }

  if (path.startsWith("/home")) return <FarMeHome />;
  if (path.startsWith("/library")) return <FarMeLibrary />;
  if (path.startsWith("/settings")) return <Settings />;
  if (path.startsWith("/dashboard")) return <FarMeDashboard />;

  return <FarMeHome />;
}

export default function App() {
  const [path, setPath] = useState(() => {
    const { pathname, search, hash } = window.location;
    if (pathname === "/" || pathname === "") {
      window.history.replaceState({}, "", "/home" + search + hash);
      return "/home";
    }
    return pathname;
  });
  const [signedIn, setSignedIn] = useState(false); 
  const onPublicPage = PUBLIC_PAGES.some((page) => path.startsWith(page));

  useEffect(() => {
    const handleNavigation = () => {
      setPath(window.location.pathname);
    };

  
    const handleLinkClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target instanceof Element ? e.target.closest("a[href]") : null;
      const href = a?.getAttribute("href");
      if (!a || !href || a.getAttribute("target") || a.hasAttribute("download")) return;
      const url = new URL(href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname.startsWith("/api")) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      e.preventDefault();
      window.history.pushState({}, "", url.pathname + url.search + url.hash);
      setPath(url.pathname);
      window.scrollTo(0, 0);
    };

    const handleAuthEvent = (e) => {
      if (e.key === "fm-auth-event") window.location.reload();
    };

    window.addEventListener("popstate", handleNavigation);
    window.addEventListener("storage", handleAuthEvent);
    document.addEventListener("click", handleLinkClick);

    return () => {
      window.removeEventListener("popstate", handleNavigation);
      window.removeEventListener("storage", handleAuthEvent);
      document.removeEventListener("click", handleLinkClick);
    };
  }, []);

  return (
    <>
      <AppRoutes path={path} onAuth={setSignedIn} />
      {}
      <BgmPlayer enabled={signedIn && !onPublicPage} showButton={path.startsWith("/home")} />
    </>
  );
}