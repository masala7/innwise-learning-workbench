import { useEffect, useState } from "react";
import { Bell, BookOpen, ClipboardList, Compass, LayoutDashboard, Library, Search, Settings2, Sparkles, Users, Workflow } from "lucide-react";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { globalSearchItems } from "@/lib/workbench-data";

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
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  useEffect(() => setHydrated(true), []);
  const normalizedQuery = query.trim().toLowerCase();
  const results = normalizedQuery
    ? globalSearchItems.filter((item) => item.title.toLowerCase().includes(normalizedQuery)).slice(0, 4)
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
            {navigation.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.to;
              return (
                <Link key={item.to} to={item.to} aria-label={item.label} className={`nav-link${active ? " nav-link-active" : ""}`} aria-current={active ? "page" : undefined}>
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
                onChange={(event) => { setQuery(event.target.value); setSearchOpen(true); }}
                onKeyDown={(event) => { if (event.key === "Escape") setSearchOpen(false); }}
              />
              {searchOpen && normalizedQuery ? (
                <div className="search-popover">
                  {results.length ? results.map((item) => (
                    <Link key={item.title} to={item.to} onClick={() => { setSearchOpen(false); setQuery(""); }} className="search-result">
                      <span className="search-result-icon"><Search size={13} /></span>
                      <span><strong>{item.title}</strong><small>{item.category}</small></span>
                    </Link>
                  )) : <div className="search-empty">No matches yet</div>}
                </div>
              ) : null}
            </div>
            <button type="button" className="icon-button notification-button" aria-label="Notifications"><Bell size={17} /><span /></button>
            <div className="profile-chip"><span className="profile-avatar">AM</span><span className="profile-text"><strong>Alex M.</strong><small>ID &amp; AI Specialist</small></span><Users size={14} className="profile-chevron" /></div>
          </div>
        </div>
      </header>
      <main className="app-main"><Outlet /></main>
      <footer className="app-footer"><span>AvantStay Operations Learning OS</span><span className="footer-demo"><span className="status-dot" />Preview workspace · sample data only</span></footer>
    </div>
  );
}