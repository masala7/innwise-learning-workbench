import { useEffect, useState } from "react";
import {
  Bell,
  BookOpen,
  ClipboardList,
  Compass,
  LayoutDashboard,
  Library,
  Search,
  Settings2,
  Sparkles,
  Users,
  Workflow,
} from "lucide-react";
import { Link, Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { globalSearchItems } from "@/lib/workbench-data";
import { supabase } from "@/lib/supabase";
import { getCurrentProfile, roleHome, type Profile } from "@/lib/auth";

const navigation = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard },
  { label: "SME Intake", to: "/intake", icon: ClipboardList },
  { label: "AI Studio", to: "/studio", icon: Sparkles },
  { label: "Library", to: "/library", icon: Library },
  { label: "Field View", to: "/field", icon: Compass },
  { label: "Leadership", to: "/leadership", icon: BookOpen },
  { label: "Sprint Board", to: "/sprints", icon: Workflow },
  { label: "Settings", to: "/settings", icon: Settings2 },
] as const;

export function WorkbenchShell() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const navigate = useNavigate();
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  useEffect(() => {
    setHydrated(true);
    if (!supabase) {
      setAuthLoading(false);
      return;
    }
    let active = true;
    const resolveSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (!active) return;
      if (!data.session) {
        setProfile(null);
        setAuthLoading(false);
        if (pathname !== "/login") await navigate({ to: "/login", replace: true });
        return;
      }
      try {
        const nextProfile = await getCurrentProfile(data.session.user);
        if (!active) return;
        if (!nextProfile || nextProfile.is_active === false) {
          await supabase.auth.signOut();
          setProfile(null);
          if (pathname !== "/login") await navigate({ to: "/login", replace: true });
        } else {
          setProfile(nextProfile);
          const allowed =
            nextProfile.role === "admin"
              ? [
                  "/",
                  "/intake",
                  "/studio",
                  "/library",
                  "/field",
                  "/leadership",
                  "/sprints",
                  "/settings",
                  "/profile",
                ]
              : nextProfile.role === "sme"
                ? ["/", "/intake", "/studio", "/library", "/sprints", "/profile"]
                : nextProfile.role === "director"
                  ? ["/", "/intake", "/library", "/leadership", "/sprints", "/profile"]
                  : ["/field", "/library", "/profile"];
          if (pathname !== "/login" && !allowed.includes(pathname)) {
            await navigate({ to: roleHome(nextProfile.role), replace: true });
          }
        }
      } catch {
        setProfile(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    };
    void resolveSession();
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setProfile(null);
        if (pathname !== "/login") void navigate({ to: "/login", replace: true });
      }
    });
    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [navigate, pathname]);

  if (pathname === "/login") {
    return <Outlet />;
  }

  if (authLoading) {
    return <div className="auth-loading">Loading workspace…</div>;
  }

  const visibleNavigation = navigation.filter((item) => {
    if (profile?.role === "field_learner") return item.to === "/field" || item.to === "/library";
    if (profile?.role === "sme") return item.to !== "/settings" && item.to !== "/leadership";
    if (profile?.role === "director")
      return (
        item.to === "/" ||
        item.to === "/library" ||
        item.to === "/leadership" ||
        item.to === "/intake" ||
        item.to === "/sprints"
      );
    return true;
  });
  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? globalSearchItems
        .filter((item) => item.title.toLowerCase().includes(normalizedQuery))
        .slice(0, 4)
    : [];

  return (
    <div className="workbench-frame" data-testid={hydrated ? "workbench-ready" : undefined}>
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand-lockup" aria-label="AvantStay Learning Workbench home">
            <span className="brand-word">avantstay</span>
            <span className="brand-product">LEARNING OS</span>
          </Link>
          <nav className="primary-nav" aria-label="Main navigation">
            {visibleNavigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  className={`nav-link${active ? " nav-link-active" : ""}`}
                  aria-current={active ? "page" : undefined}
                >
                  <Icon size={14} strokeWidth={1.8} aria-hidden="true" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
          <div className="topbar-tools">
            <div className="global-search">
              <Search size={15} aria-hidden="true" />
              <input
                aria-label="Search courses, SOPs and sprints"
                placeholder="Search courses, SOPs…"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setSearchOpen(true);
                }}
                onKeyDown={(event) => {
                  if (event.key === "Escape") setSearchOpen(false);
                }}
              />
              {searchOpen && normalizedQuery ? (
                <div className="search-popover">
                  {results.length ? (
                    results.map((item) => (
                      <Link
                        key={item.title}
                        to={item.to}
                        onClick={() => {
                          setSearchOpen(false);
                          setQuery("");
                        }}
                        className="search-result"
                      >
                        <span className="search-result-icon">
                          <Search size={13} />
                        </span>
                        <span>
                          <strong>{item.title}</strong>
                          <small>{item.category}</small>
                        </span>
                      </Link>
                    ))
                  ) : (
                    <div className="search-empty">No matches yet</div>
                  )}
                </div>
              ) : null}
            </div>
            <button
              type="button"
              className="icon-button notification-button"
              aria-label="Notifications"
            >
              <Bell size={17} />
              <span />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Sign out"
              onClick={async () => {
                if (supabase) await supabase.auth.signOut();
                await navigate({ to: "/login", replace: true });
              }}
            >
              <Users size={14} />
            </button>
            <button
              type="button"
              className="profile-chip"
              aria-label="Open my profile"
              onClick={() => {
                window.location.assign("/profile");
              }}
            >
              <span className="profile-avatar">
                {profile?.full_name
                  ?.split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase() || "AM"}
              </span>
              <span className="profile-text">
                <strong>{profile?.full_name || "Workspace user"}</strong>
                <small>
                  {profile?.role === "admin"
                    ? "Learning admin"
                    : profile?.role === "sme"
                      ? "SME reviewer"
                      : profile?.role === "director"
                        ? "Leadership"
                        : "Field learner"}
                </small>
              </span>
              <Users size={14} className="profile-chevron" />
            </button>
          </div>
        </div>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
      <footer className="app-footer">
        <span>AvantStay Operations Learning OS</span>
        <span className="footer-demo">
          <span className="status-dot" />
          Preview workspace · sample data only
        </span>
      </footer>
    </div>
  );
}
