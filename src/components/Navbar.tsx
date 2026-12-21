import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  FaRedo,
  FaChartPie,
  FaWallet,
  FaFileAlt,
  FaPlusCircle,
  FaTimes,
  FaCog,
  FaSignOutAlt,
  FaLock,
} from "react-icons/fa";

const API = "https://backend-projectexpense.onrender.com/api";
const PLACEHOLDER = "https://placehold.co/160x160/e0e7ff/4338ca?text=Profile";

const NAV_ITEMS = [
  { label: "Recurring Expense", short: "Recurring", path: "/getrecc", icon: FaRedo },
  { label: "Budgeting", short: "Budget", path: "/displaybudget", icon: FaWallet },
  { label: "Financial Planning", short: "Planning", path: "/Goals", icon: FaChartPie },
  { label: "Financial Report", short: "Reports", path: "/financialReport", icon: FaFileAlt },
  { label: "Add Expense", short: "Add expense", path: "/CreateExpense", icon: FaPlusCircle },
];

type NavbarProps = {
  
  activePath?: string;
};

const Navbar = ({ activePath }: NavbarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = activePath ?? location.pathname;

  const [user, setUser] = useState<{
    fullname: string;
    profilePic?: string;
  } | null>(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showSignOutForm, setShowSignOutForm] = useState(false);
  const settingsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(`${API}/profile/userProfile`, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        });
        if (!res.ok) throw new Error("Failed to fetch profile");
        setUser(await res.json());
      } catch (err) {
        console.error("Error fetching profile:", err);
      }
    };

    fetchProfile();
  }, []);

  // Close the dropdown when clicking outside it, or pressing Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        settingsRef.current &&
        !settingsRef.current.contains(e.target as Node)
      ) {
        setSettingsOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSettingsOpen(false);
        setShowSignOutForm(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
          <Link to="/profilePage" className="flex items-center gap-3 self-start lg:self-auto">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 to-violet-600 shadow-lg shadow-indigo-500/20">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                className="h-6 w-6 text-white"
              >
                <path
                  d="M4 17V7l5 6 3-4 3 4 5-6v10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <span className="text-xl font-extrabold tracking-tight sm:text-2xl">
              finansio<span className="text-indigo-400">.</span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden flex-wrap items-center justify-end gap-2 lg:flex">
            {NAV_ITEMS.map(({ label, path, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => navigate(path)}
                aria-current={currentPath === path ? "page" : undefined}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 ${
                  label === "Add Expense"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md hover:-translate-y-0.5 hover:shadow-lg"
                    : currentPath === path
                    ? "border border-indigo-400 bg-indigo-100 text-indigo-700"
                    : "border border-slate-100 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                }`}
              >
                <Icon className="text-base" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Settings button + dropdown */}
          <div
            ref={settingsRef}
            className="absolute right-4 top-4 sm:right-6 lg:static lg:shrink-0"
          >
            <button
              type="button"
              aria-label="Settings"
              aria-haspopup="menu"
              aria-expanded={settingsOpen}
              onClick={() => setSettingsOpen((prev) => !prev)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border text-lg transition duration-200 ${
                settingsOpen
                  ? "border-indigo-400 bg-indigo-600 text-white"
                  : "border-white/20 bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              <FaCog className={settingsOpen ? "rotate-90 transition" : "transition"} />
            </button>

            {settingsOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-60 rounded-2xl border border-slate-100 bg-white p-5 text-center text-slate-800 shadow-2xl shadow-indigo-200/50 sm:w-64 lg:w-72"
              >
                <h4 className="break-words text-base font-bold text-slate-800 sm:text-lg">
                  {user ? user.fullname : "Loading..."}
                </h4>
                <img
                  src={user?.profilePic || PLACEHOLDER}
                  alt={user?.fullname}
                  className="mx-auto mt-3 h-20 w-20 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-indigo-200 sm:h-24 sm:w-24"
                />
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    setShowSignOutForm(true);
                  }}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <FaSignOutAlt />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Floating dock for medium and small screens */}
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 lg:hidden"
      >
        <div className="pointer-events-none absolute inset-x-8 bottom-3 h-12 rounded-full bg-indigo-500/20 blur-2xl" />
        <div className="relative mx-auto grid max-w-xl grid-cols-5 items-end gap-1 rounded-[1.8rem] border border-white/10 bg-slate-950/90 px-2 pb-2 pt-3 shadow-[0_12px_40px_rgba(15,23,42,0.35)] ring-1 ring-black/10 backdrop-blur-2xl">
          {NAV_ITEMS.map(({ label, short, path, icon: Icon }) => {
            const active = currentPath === path;
            const isAddExpense = label === "Add Expense";

            return (
              <button
                key={label}
                type="button"
                onClick={() => navigate(path)}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-w-0 flex-col items-center justify-end gap-1.5 rounded-2xl px-0.5 py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isAddExpense ? "-mt-8" : "min-h-[3.65rem]"
                }`}
              >
                {isAddExpense ? (
                  <>
                    <span className="relative flex h-[3.65rem] w-[3.65rem] items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-indigo-400 via-indigo-600 to-violet-700 text-2xl text-white shadow-[0_8px_24px_rgba(99,102,241,0.5)] ring-[5px] ring-slate-950 transition duration-300 group-hover:-translate-y-1 group-active:scale-95">
                      <Icon />
                    </span>
                    <span className="whitespace-nowrap text-[9px] font-bold tracking-wide text-indigo-200 sm:text-[10px]">
                      {short}
                    </span>
                  </>
                ) : (
                  <>
                    <span
                      className={`relative flex h-9 w-11 items-center justify-center rounded-2xl text-lg transition-all duration-300 ${
                        active
                          ? "bg-indigo-500/20 text-indigo-300 shadow-inner shadow-indigo-400/10"
                          : "text-slate-400 group-hover:-translate-y-0.5 group-hover:bg-white/5 group-hover:text-white"
                      }`}
                    >
                      <Icon />
                      {active && (
                        <span className="absolute -top-1 right-1 h-1.5 w-1.5 rounded-full bg-indigo-300 shadow-[0_0_8px_rgba(165,180,252,0.9)]" />
                      )}
                    </span>
                    <span
                      className={`max-w-full truncate text-[9px] font-semibold tracking-wide sm:text-[10px] ${
                        active ? "text-indigo-200" : "text-slate-400 group-hover:text-slate-200"
                      }`}
                    >
                      {short}
                    </span>
                    <span
                      className={`h-0.5 rounded-full transition-all duration-300 ${
                        active ? "w-5 bg-indigo-400" : "w-0 bg-transparent"
                      }`}
                    />
                  </>
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Sign out password form (modal) */}
      {showSignOutForm && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
          onClick={() => setShowSignOutForm(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="signout-title"
            className="w-full max-w-sm rounded-3xl border border-white bg-white p-6 text-slate-800 shadow-2xl shadow-indigo-300/40 sm:max-w-md sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-lg text-rose-600">
                <FaLock />
              </div>
              <div className="min-w-0">
                <h3 id="signout-title" className="text-lg font-bold sm:text-xl">
                  Confirm Sign Out
                </h3>
                <p className="text-xs text-slate-500 sm:text-sm">
                  Enter your password to log out
                </p>
              </div>
            </div>

            <Formik
              initialValues={{ password: "" }}
              validate={(values) => {
                const errors: { password?: string } = {};
                if (!values.password) errors.password = "Password is required";
                return errors;
              }}
              onSubmit={async (values, { setSubmitting, setStatus }) => {
                setStatus(undefined);
                try {
                  const res = await fetch(`${API}/auth/signOut`, {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                      Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },
                    body: JSON.stringify({ password: values.password }),
                  });

                  if (!res.ok) {
                    let message = "Failed to sign out";
                    try {
                      const data = await res.json();
                      message = data?.message || data?.error || message;
                    } catch {
                      /* response had no JSON body */
                    }
                    throw new Error(message);
                  }

                  localStorage.removeItem("token");
                  setShowSignOutForm(false);
                  navigate("/");
                } catch (err) {
                  console.error("Error signing out:", err);
                  setStatus(
                    err instanceof Error ? err.message : "Failed to sign out"
                  );
                } finally {
                  setSubmitting(false);
                }
              }}
            >
              {({ isSubmitting, status }) => (
                <Form className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="signout-password"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Password
                    </label>
                    <Field
                      id="signout-password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      autoFocus
                      placeholder="Enter your password"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                    />
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="mt-2 text-xs font-medium text-rose-600"
                    />
                  </div>

                  {status && (
                    <p className="rounded-xl bg-rose-50 px-4 py-3 text-xs font-medium text-rose-600 sm:text-sm">
                      {status}
                    </p>
                  )}

                  <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={() => setShowSignOutForm(false)}
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FaTimes />
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <FaSignOutAlt />
                      {isSubmitting ? "Signing out..." : "Sign Out"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;