
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";

import {
  FaRedo,
  FaChartPie,
  FaWallet,
  FaFileAlt,
  FaPlusCircle,
  FaUserEdit,
  FaEnvelope,
  FaCamera,
  FaSave,
  FaTimes,
  FaCog,
  FaSignOutAlt,
  FaLock,
} from "react-icons/fa";
 
const ProfilePage = () => {
  const navigate = useNavigate();
  const location = useLocation();
 
  const [user, setUser] = useState<{
    fullname: string;
    email: string;
    profilePic?: string;
  } | null>(null);
 
  const [alter, setalter] = useState(false);
  const [newPic, setNewPic] = useState("");
 
  
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [showSignOutForm, setShowSignOutForm] = useState(false);
  const settingsRef = useRef<HTMLDivElement | null>(null);
 
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch(
          "https://backend-projectexpense.onrender.com/api/profile/userProfile",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
 
        if (!res.ok) throw new Error("Failed to fetch profile");
 
        const data = await res.json();
 
        setUser(data);
        setNewPic(data.profilePic ?? "");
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
 
const handleBudget =()=>{
   navigate("/displaybudget");
}

  const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      Budgeting: "/displaybudget",
      "Financial Planning": "/Goals",
      "Financial Report": "/financialReport",
      "Add Expense": "/CreateExpense",
    };

    const route = routes[label];
    if (route) navigate(route);
  };
 

  const navItems = [
    { label: "Recurring Expense", icon: FaRedo },
    { label: "Budgeting", icon: FaWallet },
    { label: "Financial Planning", icon: FaChartPie },
    { label: "Financial Report", icon: FaFileAlt },
    { label: "Add Expense", icon: FaPlusCircle },
  ];
 
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">
      
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div >
              {/* <FaChartPie /> */}
            </div>
 
            {/* <div> */}
              {/* <h1 className="text-xl font-extrabold tracking-tight text-slate-800 sm:text-2xl">
                Fina<span className="text-indigo-600">nsio</span>
              </h1>
              <p className="text-xs text-slate-500">
                Your personal finance space
              </p> */}
                 <a href="/profilePage" className="flex items-center gap-3">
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
          </a>
            </div>
          {/* </div> */}
 
         
          {/* Desktop navigation */}
          <nav className="hidden lg:flex flex-wrap items-center justify-end gap-2">
            {navItems.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNavigation(label)}
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition duration-200 ${
                  label === "Add Expense"
                    ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:-translate-y-0.5 hover:shadow-lg"
                    : "border border-slate-100 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                }`}
              >
                <Icon className="text-base" />
                <span>{label}</span>
              </button>
            ))}
          </nav>

          {/* Settings button + dropdown.
              Small/medium screens: pinned to the top-right of the header (beside the logo).
              Large screens: sits at the end of the header row. */}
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
                  src={
                    user?.profilePic ||
                    "https://placehold.co/160x160/e0e7ff/4338ca?text=Profile"
                  }
                  alt={user?.fullname}
                  className="mx-auto mt-3 h-20 w-20 rounded-full border-4 border-white object-cover shadow-md ring-2 ring-indigo-200 sm:h-24 sm:w-24"
                />
 
                <button
                  type="button"
                  onClick={() => {
                    setSettingsOpen(false);
                    setShowSignOutForm(true);
                  }}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-rose-200 transition hover:-translate-y-0.5 hover:shadow-lg"
                >
                  <FaSignOutAlt />
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Innovative floating dock for medium and small screens */}
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 lg:hidden"
      >
        <div className="pointer-events-none absolute inset-x-8 bottom-3 h-12 rounded-full bg-indigo-500/20 blur-2xl" />
        <div className="relative mx-auto grid max-w-xl grid-cols-5 items-end gap-1 rounded-[1.8rem] border border-white/10 bg-slate-950/90 px-2 pb-2 pt-3 shadow-[0_12px_40px_rgba(15,23,42,0.35)] ring-1 ring-black/10 backdrop-blur-2xl">

          {navItems.map(({ label, icon: Icon }) => {
            const routes: Record<string, string> = {
              "Recurring Expense": "/getrecc",
              Budgeting: "/displaybudget",
              "Financial Planning": "/Goals",
              "Financial Report": "/financialReport",
              "Add Expense": "/CreateExpense",
            };
            const active = location.pathname === routes[label];
            const isAddExpense = label === "Add Expense";
            const shortLabel: Record<string, string> = {
              "Recurring Expense": "Recurring",
              Budgeting: "Budget",
              "Financial Planning": "Planning",
              "Financial Report": "Reports",
              "Add Expense": "Add expense",
            };

            return (
              <button
                key={label}
                type="button"
                onClick={() => handleNavigation(label)}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={`group relative flex min-w-0 flex-col items-center justify-end gap-1.5 rounded-2xl px-0.5 py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                  isAddExpense ? "-mt-8" : "min-h-[3.65rem]"
                }`}
              >
                {isAddExpense ? (
                  <>
                    <span className="relative flex h-[3.65rem] w-[3.65rem] items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-indigo-400 via-indigo-600 to-violet-700 text-2xl text-white shadow-[0_4px_8px_rgba(99,102,241,0.5)] ring-[1px] ring-slate-950 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_1px_1px_rgba(99,102,241,0.65)] group-active:scale-95">
                      <Icon />
                
                    </span>
                    <span className="whitespace-nowrap text-[9px] font-bold tracking-wide text-indigo-200 sm:text-[10px]">
                      {shortLabel[label]}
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
                      {shortLabel[label]}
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

<section className="w-full px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
  <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-center rounded-2xl border border-indigo-100 bg-white/80 px-5 py-6 text-center shadow-md shadow-indigo-100/50 sm:px-8 sm:py-7 md:flex-row md:justify-between md:text-left lg:px-10 lg:py-8">
    
    <div className="mb-5 md:mb-0 md:mr-6">
      <h3 className="text-lg font-bold text-slate-800 sm:text-xl lg:text-2xl">
        Add Your Income
      </h3>
 
      <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
        Add your income to help us to give a financial report for you.
      </p>
    </div>
 
    <button
      type="button"
      onClick={() => navigate("/addingincome")}
      className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
    >
      Add Your Income
    </button>
     </div>
</section>
      
      <main className="mx-auto w-full max-w-7xl px-4 pt-8 pb-28 sm:px-6 sm:pt-12 sm:pb-28 lg:px-8 lg:py-12">
        {/* Welcome banner */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200/60 sm:p-9 lg:p-10">
          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10" />
          <div className="pointer-events-none absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-violet-300/20" />
 
          <div className="relative z-10 max-w-2xl">
            <p className="mb-2 text-sm font-medium tracking-wide text-indigo-100">
              YOUR FINANCIAL DASHBOARD
            </p>
 
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              Welcome {user?.fullname ? `, ${user.fullname}` : ""}!
            </h2>
 
            <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
              Manage your profile and keep your financial journey organized,
              one step at a time.
            </p>
          </div>
 
          <FaChartPie className="absolute bottom-5 right-6 hidden text-7xl text-white/15 sm:block lg:right-12 lg:text-8xl" />
        </section>
 
       
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
        
          <div className="rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-indigo-100/70 sm:p-8 lg:col-span-2">
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-100 text-lg text-indigo-600">
                <FaUserEdit />
              </div>
 
              <div>
                <h3 className="text-xl font-bold text-slate-800">
                  My Profile
                </h3>
                <p className="text-sm text-slate-500">
                  Manage your personal information
                </p>
              </div>
            </div>
 
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              
              <div className="relative shrink-0">
                <img
                  src={
                    newPic ||
                    user?.profilePic ||
                    "https://placehold.co/160x160/e0e7ff/4338ca?text=Profile"
                  }
                  alt={user?.fullname}
                  className="h-32 w-32 rounded-full border-4 border-white object-cover shadow-lg ring-2 ring-indigo-200 sm:h-36 sm:w-36"
                />
 
                <div className="absolute bottom-1 right-1 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-indigo-600 text-sm text-white shadow">
                  <FaCamera />
                </div>
              </div>
 
              
              <div className="w-full min-w-0 flex-1 text-center sm:text-left">
                {alter ? (
                  <Formik
                    enableReinitialize
                    initialValues={{
                      fullname: user?.fullname ?? "",
                      profilePic: null as File | null,
                    }}
                    validate={(values) => {
                      const errors: { fullname?: string; profilePic?: string } = {};
                      if (!values.fullname.trim()) {
                        errors.fullname = "Full name is required";
                      }
                      if (values.profilePic && !values.profilePic.type.startsWith("image/")) {
                        errors.profilePic = "Please select a valid image file";
                      }
                      if (values.profilePic && values.profilePic.size > 5 * 1024 * 1024) {
                        errors.profilePic = "Image must be 5 MB or smaller";
                      }
                      return errors;
                    }}
                    onSubmit={async (values, { setSubmitting, setStatus }) => {
                      setStatus(undefined);
                      try {
                        const formData = new FormData();
                        formData.append("fullname", values.fullname.trim());
                        if (values.profilePic) {
                          formData.append("profilePic", values.profilePic);
                        }

                        const updatePro = await fetch(
                          "https://backend-projectexpense.onrender.com/api/profile/updateProfile",
                          {
                            method: "PUT",
                            headers: {
                              Authorization: `Bearer ${localStorage.getItem("token")}`,
                            },
                            body: formData,
                          }
                        );

                        const responseData = await updatePro.json();
                        if (!updatePro.ok) {
                          throw new Error(
                            responseData?.message || responseData?.error || "Failed to update profile"
                          );
                        }

                        // Supports both { user: {...} } and direct user-object responses.
                        const updatedUser = responseData.user ?? responseData;
                        if (!updatedUser?.fullname) {
                          throw new Error("The server did not return the updated user details");
                        }

                        setUser(updatedUser);
                        setNewPic(updatedUser.profilePic ?? "");
                        setalter(false);
                      } catch (err) {
                        console.error("Error updating profile:", err);
                        setStatus(
                          err instanceof Error ? err.message : "Unable to update profile"
                        );
                      } finally {
                        setSubmitting(false);
                      }
                    }}
                  >
                    {({ isSubmitting, status, setFieldValue, values }) => (
                      <Form className="w-full space-y-5" noValidate>
                        <div>
                          <label
                            htmlFor="fullname"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Fullname
                          </label>
                          <Field
                            id="fullname"
                            name="fullname"
                            type="text"
                            placeholder="Enter your full name"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                          />
                          <ErrorMessage
                            name="fullname"
                            component="p"
                            className="mt-2 text-xs font-medium text-rose-600"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="profilePic"
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Upload Profile Picture
                          </label>
                          <input
                            id="profilePic"
                            name="profilePic"
                            type="file"
                            accept="image/*"
                            onChange={(event) => {
                              const file = event.currentTarget.files?.[0] ?? null;
                              setFieldValue("profilePic", file);
                              if (file) {
                                setNewPic(URL.createObjectURL(file));
                              } else {
                                setNewPic(user?.profilePic ?? "");
                              }
                            }}
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                          />
                          {values.profilePic && (
                            <p className="mt-2 text-xs text-slate-500">
                              Selected: {values.profilePic.name}
                            </p>
                          )}
                          <ErrorMessage
                            name="profilePic"
                            component="p"
                            className="mt-2 text-xs font-medium text-rose-600"
                          />
                        </div>

                        {status && (
                          <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-600">
                            {status}
                          </p>
                        )}

                        <div className="flex flex-wrap justify-center gap-3 sm:justify-start">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            <FaSave />
                            {isSubmitting ? "Saving..." : "Save Changes"}
                          </button>

                          <button
                            type="button"
                            disabled={isSubmitting}
                            onClick={() => {
                              setNewPic(user?.profilePic ?? "");
                              setalter(false);
                            }}
                            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-60"
                          >
                            <FaTimes />
                            Cancel
                          </button>
                        </div>
                      </Form>
                    )}
                  </Formik>
                ) : (
                  <>
                    {/* <p className="mb-1 text-sm font-medium text-indigo-600">
                      Profile owner
                    </p> */}
 
                    <h3 className="break-words text-2xl font-extrabold text-slate-800 sm:text-3xl">
                      {user ? user.fullname : "Loading your profile..."}
                    </h3>
 
                    {user?.email && (
                      <p className="mt-3 flex min-w-0 items-center justify-center gap-2 break-all text-sm text-slate-500 sm:justify-start">
                        <FaEnvelope className="shrink-0 text-indigo-400" />
                        {user.email}
                      </p>
                    )}
 
                    <p className="mt-4 text-sm leading-6 text-slate-500">
                      Keep your personal details up to date for a more
                      personalized experience.
                    </p>
 
                    <button
                      type="button"
                      onClick={() => setalter(true)}
                      disabled={!user}
                      className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-5 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <FaUserEdit />
                      Edit Profile
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
 
          {/* Quick actions card */}
          <aside className="rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-indigo-100/70 sm:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-800">
                Quick Actions
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Jump into your finances
              </p>
            </div>
 
            <div className="space-y-3">
              <div className="flex items-center gap-3 rounded-2xl bg-indigo-50 p-4 transition hover:bg-indigo-100">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-lg text-white">
                  <FaRedo />
                </div>
                <div>
                  <p className="font-semibold text-slate-800" onClick={()=>{
                    navigate("/getrecc")
                  }}>
                    Recurring Expense
                  </p>
                  <p className="text-xs text-slate-500">
                    Manage regular payments
                  </p>
                </div>
              </div>
 
              <div className="flex items-center gap-3 rounded-2xl bg-violet-50 p-4 transition hover:bg-violet-100">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-600 text-lg text-white">
                  <FaWallet />
                </div>
                <div>
                  <p className="font-semibold text-slate-800" onClick={handleBudget}>Budgeting</p>
                  <p className="text-xs text-slate-500">
                    Organize your spending
                  </p>
                </div>
              </div>
 
              <div className="flex items-center gap-3 rounded-2xl bg-sky-50 p-4 transition hover:bg-sky-100">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-sky-600 text-lg text-white">
                  <FaChartPie />
                </div>
                <div>
                  <p className="font-semibold text-slate-800" onClick={()=>{
                    navigate("/Goals")
                  }}>
                    Financial Planning
                  </p>
                  <p className="text-xs text-slate-500">
                    Plan your financial goals
                  </p>
                </div>
              </div>
 
              <div className="flex items-center gap-3 rounded-2xl bg-amber-50 p-4 transition hover:bg-amber-100">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-amber-500 text-lg text-white">
                  <FaFileAlt />
                </div>
                <div>
                  <p className="font-semibold text-slate-800" onClick={()=>{
                    navigate("/financialReport")
                  }}>
                    Financial Report
                  </p>
                  <p className="text-xs text-slate-500">
                    Review your finances
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </section>
 
        <footer className="py-8 text-center text-xs text-slate-400">
          Made for a clearer view of your finances.
        </footer>
      </main>
 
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
            className="w-full max-w-sm rounded-3xl border border-white bg-white p-6 shadow-2xl shadow-indigo-300/40 sm:max-w-md sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-rose-100 text-lg text-rose-600">
                <FaLock />
              </div>
              <div className="min-w-0">
                <h3
                  id="signout-title"
                  className="text-lg font-bold text-slate-800 sm:text-xl"
                >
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
                if (!values.password) {
                  errors.password = "Password is required";
                }
                return errors;
              }}
              onSubmit={async (values, { setSubmitting, setStatus }) => {
                setStatus(undefined);
                try {
                  const res = await fetch(
                    "https://backend-projectexpense.onrender.com/api/auth/signOut",
                    {
                      method: "POST",
                      headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem(
                          "token"
                        )}`,
                      },
                      body: JSON.stringify({ password: values.password }),
                    }
                  );
 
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
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-rose-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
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
    </div>
  );
};
 
export default ProfilePage;