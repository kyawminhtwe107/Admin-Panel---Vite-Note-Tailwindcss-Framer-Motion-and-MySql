import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import {
  ChevronDown,
  Fingerprint,
  KeyRound,
  MoonStar,
  Shield,
  ShieldCheck,
  SunMedium,
  UserCircle2,
  Users
} from "lucide-react";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { logout } from "@/store/slices/authSlice";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { to: "/dashboard", labelKey: "nav.dashboard", icon: Shield, titleKey: "page.dashboard" },
  { to: "/users", labelKey: "nav.users", icon: Users, titleKey: "page.users" },
  { to: "/roles", labelKey: "nav.roles", icon: KeyRound, titleKey: "page.roles" },
  {
    to: "/permissions",
    labelKey: "nav.permissions",
    icon: Fingerprint,
    titleKey: "page.permissions"
  }
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const dispatch = useAppDispatch();
  const { user, roles } = useAppSelector((state) => state.auth);
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [profileOpen, setProfileOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(
    ["/users", "/roles", "/permissions"].includes(location.pathname)
  );
  const profileRef = useRef<HTMLDivElement | null>(null);
  const accountItems = navItems.filter((item) => item.to !== "/dashboard");
  const currentPage =
    navItems.find((item) => item.to === location.pathname) ?? navItems[0];
  const primaryRole = roles[0]?.displayName ?? "Administrator";
  const sidebarClassName =
    theme === "dark"
      ? "border-r border-ink/10 bg-panel text-ink"
      : "bg-gradient-to-br from-ink to-tide text-white";

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!profileRef.current?.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerDown);
    return () => document.removeEventListener("mousedown", handlePointerDown);
  }, []);

  useEffect(() => {
    setProfileOpen(false);

    if (["/users", "/roles", "/permissions"].includes(location.pathname)) {
      setAccountMenuOpen(true);
    }
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-sand">
      <div className="mx-auto min-h-screen w-full px-6 py-6 lg:pl-[285px]">
        <aside
          className={`${sidebarClassName} p-6 shadow-panel lg:fixed lg:inset-y-0 lg:left-0 lg:w-[260px] lg:overflow-y-auto`}
        >
          <div>
            <p className="font-serif text-3xl">BEC Admin</p>
            <p className={`mt-2 text-sm ${theme === "dark" ? "text-ink/62" : "text-white/75"}`}>
              {t("page.dashboard.description")}
            </p>
          </div>
          <nav className="mt-8 space-y-2">
            <Link
              to="/dashboard"
              className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                location.pathname === "/dashboard"
                  ? theme === "dark"
                    ? "bg-tide/14 text-ink"
                    : "bg-white/16 text-white"
                  : theme === "dark"
                    ? "text-ink/68 hover:bg-tide/10 hover:text-ink"
                    : "text-white/75 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Shield className="h-4 w-4" />
              {t("nav.dashboard")}
            </Link>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setAccountMenuOpen((value) => !value)}
                className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  ["/users", "/roles", "/permissions"].includes(location.pathname)
                    ? theme === "dark"
                      ? "bg-tide/14 text-ink"
                      : "bg-white/16 text-white"
                    : theme === "dark"
                      ? "text-ink/68 hover:bg-tide/10 hover:text-ink"
                      : "text-white/75 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Users className="h-4 w-4" />
                  {t("nav.account")}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition ${accountMenuOpen ? "rotate-180" : ""}`}
                />
              </button>

              {accountMenuOpen ? (
                <div className="ml-4 space-y-2 border-l border-current/10 pl-4">
                  {accountItems.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.to;

                    return (
                      <Link
                        key={item.to}
                        to={item.to}
                        className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                          active
                            ? theme === "dark"
                              ? "bg-tide/14 text-ink"
                              : "bg-white/16 text-white"
                            : theme === "dark"
                              ? "text-ink/68 hover:bg-tide/10 hover:text-ink"
                              : "text-white/75 hover:bg-white/10 hover:text-white"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                        {t(item.labelKey)}
                      </Link>
                    );
                  })}
                </div>
              ) : null}
            </div>
          </nav>
          {/* <button
            type="button"
            onClick={() => dispatch(logout())}
            className={`mt-8 rounded-full px-4 py-2 text-sm font-semibold transition ${
              theme === "dark"
                ? "border border-ink/10 bg-sand text-ink hover:border-tide/30 hover:text-tide"
                : "bg-white/12 text-white hover:bg-white/18"
            }`}
          >
            {t("profile.logout")}
          </button> */}
        </aside>
        <header className="fixed left-0 right-0 top-0 z-20 border-b border-ink/10 bg-panel/90 shadow-[0_10px_30px_rgba(15,23,42,0.06)] backdrop-blur lg:left-[260px]">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-tide">
                {t("app.name")}
              </p>
              <h1 className="mt-1 font-serif text-3xl text-ink">{t(currentPage.titleKey)}</h1>
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <div className="flex overflow-hidden rounded-2xl border border-ink/10 bg-panel shadow-sm">
                <button
                  type="button"
                  onClick={() => setLanguage("en")}
                  className={`px-3 py-2 text-xs font-semibold transition ${
                    language === "en" ? "bg-tide text-white" : "text-ink/70 hover:bg-sand"
                  }`}
                >
                  {t("lang.english")}
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage("th")}
                  className={`px-3 py-2 text-xs font-semibold transition ${
                    language === "th" ? "bg-tide text-white" : "text-ink/70 hover:bg-sand"
                  }`}
                >
                  {t("lang.thai")}
                </button>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-11 w-11 items-center justify-center rounded-2xl border border-ink/10 bg-panel text-ink/70 shadow-sm transition hover:border-tide/30 hover:text-tide"
                aria-label={theme === "dark" ? t("theme.light") : t("theme.dark")}
                title={theme === "dark" ? t("theme.light") : t("theme.dark")}
              >
                {theme === "dark" ? (
                  <SunMedium className="h-5 w-5" />
                ) : (
                  <MoonStar className="h-5 w-5" />
                )}
              </button>
              <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setProfileOpen((value) => !value)}
                className="flex items-center gap-3 rounded-2xl border border-tide/15 bg-sand px-4 py-2 text-left shadow-sm transition hover:border-tide/30 hover:bg-panel"
              >
                <div className="rounded-full bg-tide/10 p-2 text-tide">
                  <UserCircle2 className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">
                    {user?.name ?? t("profile.fallbackName")}
                  </p>
                  <div className="mt-1 flex items-center gap-2 text-xs text-ink/65">
                    <ShieldCheck className="h-3.5 w-3.5 text-tide" />
                    <span>{primaryRole}</span>
                  </div>
                </div>
                <ChevronDown
                  className={`h-4 w-4 text-ink/45 transition ${profileOpen ? "rotate-180" : ""}`}
                />
              </button>
              {profileOpen ? (
                <div className="absolute right-0 top-[calc(100%+0.75rem)] w-80 rounded-[1.5rem] border border-ink/10 bg-panel p-4 shadow-[0_18px_45px_rgba(15,23,42,0.16)]">
                  <div className="flex items-start gap-3">
                    <div className="rounded-full bg-tide/10 p-3 text-tide">
                      <UserCircle2 className="h-7 w-7" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-ink">
                        {user?.name ?? t("profile.fallbackName")}
                      </p>
                      <p className="mt-1 break-all text-sm text-ink/60">
                        {user?.email ?? t("profile.fallbackEmail")}
                      </p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl bg-sand px-4 py-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-tide">
                      {t("profile.role")}
                    </p>
                    <div className="mt-2 flex items-center gap-2 text-sm font-medium text-ink">
                      <ShieldCheck className="h-4 w-4 text-tide" />
                      <span>{primaryRole}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => dispatch(logout())}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-semibold text-white transition hover:bg-tide"
                  >
                    <UserCircle2 className="h-4 w-4" />
                    <span>{t("profile.logout")}</span>
                  </button>
                </div>
              ) : null}
            </div>
            </div>
          </div>
        </header>
        <motion.main
          className="pt-28 lg:pt-32"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  );
}
