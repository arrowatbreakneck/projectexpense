import { useFormik } from "formik";
import { useEffect, useState } from "react";
import {  useNavigate } from "react-router-dom";


import {
  FaRedo,
  FaChartPie,
  FaWallet,
  FaFileAlt,
  
  FaReceipt,
 
} from "react-icons/fa";

const FinancePlanning = () => {
const navigate = useNavigate();
const [notify,setnotify]=useState(false);

  
  useEffect(() => {
    if (!notify) return;

    const timer = window.setTimeout(() => {
      setnotify(false);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notify]);

  const formik = useFormik({
    initialValues: {
      goal: "",
      requiredAmount: "",
      duration: "",
    },
    onSubmit: async (values) => {
      try {
        const pushingGoals = await fetch(
          "https://backend-projectexpense.onrender.com/api/finplan/finplanning",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(values),
          }
        );

        const data = await pushingGoals.json();

        if (pushingGoals.ok) {
          formik.resetForm();
          setnotify(true);
        } else {
          console.error(data?.message || "Unable to save financial goal.");
        }

        console.log(data);
      } catch (error) {
        console.log("error in sending data");
      }
    },
  });

  const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      "Budgeting": "/displaybudget",
      "Financial Planning": "/finplanning",
      "Financial Report": "/financialReport",
      "display Expenses": "/displayingExpense",
    };

    const route = routes[label];
    if (route) navigate(route);
  };

  const navItems = [
    { label: "Recurring Expense", icon: FaRedo },
    { label: "Budgeting", icon: FaWallet },
    { label: "Financial Planning", icon: FaChartPie },
    { label: "Financial Report", icon: FaFileAlt },
    { label: "display Expenses", icon: FaReceipt},
  ];

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">

      {/* Responsive success notification */}
      {notify && (
        <div
          role="alert"
          aria-live="polite"
          className="fixed right-3 top-4 z-[100] w-[calc(100%-1.5rem)] max-w-sm sm:right-6 sm:top-6 sm:w-[380px] md:right-8"
        >
          <div className="flex items-start gap-3 rounded-2xl border border-emerald-100 bg-white p-4 shadow-2xl shadow-slate-900/15 sm:p-5">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 sm:h-12 sm:w-12">
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <div className="min-w-0 flex-1 pt-0.5">
              <h3 className="text-sm font-extrabold text-slate-800 sm:text-base">
                Goal Added Successfully!
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Your financial goal has been added. Keep saving and make your dreams come true!
              </p>
            </div>

            <button
              type="button"
              onClick={() => setnotify(false)}
              aria-label="Close notification"
              className="shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>
      )}

  <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
          <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
            <div className="flex items-center gap-3">
            
   
            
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
                    label === "Financial Planning"
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-200 hover:-translate-y-0.5 hover:shadow-lg"
                      : "border border-slate-100 bg-white text-slate-600 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  <Icon className="text-base" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
  
     </div>
        </header>
  
        
        <nav
          aria-label="Main navigation"
          className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 lg:hidden"
        >
          <div className="pointer-events-none absolute inset-x-8 bottom-3 h-12 rounded-full bg-indigo-500/20 blur-2xl" />
          <div className="relative mx-auto grid max-w-xl grid-cols-5 items-end gap-1 rounded-[1.8rem] border border-white/10 bg-slate-950/90 px-2 pb-2 pt-3 shadow-[0_12px_40px_rgba(15,23,42,0.35)] ring-1 ring-black/10 backdrop-blur-2xl">
  
            {navItems.map(({ label, icon: Icon }) => {
              const routes: Record<string, string> = {
                "Recurring Expense": "/getrecc",
                "Budgeting": "/displaybudget",
                "Financial Planning": "/finplanning",
                "Financial Report": "/financialReport",
                "display Expenses": "/displayingExpense",
              };
              const active = location.pathname === routes[label];
              const isAddExpense = label === "Add Expense";
              const shortLabel: Record<string, string> = {
                "Recurring Expense": "Recurring",
                Budgeting: "Budget",
                "Financial Planning": "Planning",
                "Financial Report": "Reports",
                "display Expenses": "expenses",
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
                      <span className="relative flex h-[3.65rem] w-[3.65rem] items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-indigo-400 via-indigo-600 to-violet-700 text-2xl text-white shadow-[0_8px_24px_rgba(99,102,241,0.5)] ring-[5px] ring-slate-950 transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_12px_30px_rgba(99,102,241,0.65)] group-active:scale-95">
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

      
      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">

        
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          
          <section className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">

            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Your financial future
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Dream big,
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                plan smart.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-500 sm:text-lg lg:mx-0">
              Every great achievement starts with a goal. Set your financial
              targets, plan your savings, and turn your dreams into reality.
            </p>

            
            <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3 lg:grid-cols-1">

              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Set clear goals
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Decide what you want to achieve.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M12 3v18m7-14H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Plan your savings
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Set a target amount for your dream.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M4 19V5m0 14h17M8 15l4-5 3 3 5-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Achieve milestones
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Turn small steps into big achievements.
                  </p>
                </div>
              </div>

            </div>

            {/* Motivation Card */}
            <div className="mt-6 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 text-left">
              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  ✨
                </div>

                <div>
                  <h3 className="font-bold text-indigo-900">
                    Small savings, big dreams!
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-indigo-700">
                    Consistency matters more than the amount you save today.
                    Start with a goal and keep moving forward.
                  </p>
                </div>

              </div>
            </div>

          </section>

          
          <section className="mx-auto w-full max-w-xl">

            <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_80px_-24px_rgba(49,46,129,0.22)]">

              
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-5 py-7 text-white sm:px-8 sm:py-9">

                <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/20" />

                <div className="pointer-events-none absolute -bottom-20 right-20 h-36 w-36 rounded-full bg-white/15" />

                <div className="relative">

                  <p className="text-sm font-medium text-indigo-100">
                    YOUR FINANCES
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Set your financial goal
                  </h2>

                  <p className="mt-2 text-sm text-indigo-100 sm:text-base">
                    Define your target and create your future.
                  </p>

                </div>
              </div>

              
              <form
                onSubmit={formik.handleSubmit}
                className="space-y-5 p-5 sm:space-y-6 sm:p-8"
              >

               
                <div>
                  <label
                    htmlFor="goal"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    What is your financial goal?
                  </label>

                  <input
                    id="goal"
                    name="goal"
                    type="text"
                    value={formik.values.goal}
                    onChange={formik.handleChange}
                    placeholder="e.g. Buy a car, Dream home, Vacation"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    required
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Give your goal a name that inspires you.
                  </p>
                </div>

                
                <div>
                  <label
                    htmlFor="requiredAmount"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Target amount
                  </label>

                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10">

                    <span className="pl-4 text-xl font-bold text-indigo-600">
                      ₹
                    </span>

                    <input
                      id="requiredAmount"
                      name="requiredAmount"
                      type="number"
                      min="0"
                      step="any"
                      value={formik.values.requiredAmount}
                      onChange={formik.handleChange}
                      placeholder="0.00"
                      className="w-full min-w-0 bg-transparent px-3 py-3.5 text-lg font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                      required
                    />

                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    How much money do you need to achieve this goal?
                  </p>
                </div>

                
                <div>
                  <label
                    htmlFor="duration"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Goal duration
                  </label>

                  <select
                    id="duration"
                    name="duration"
                    value={formik.values.duration}
                    onChange={formik.handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    required
                  >
                    <option value="">Select your timeline</option>
                    <option value="3 months">3 Months</option>
                    <option value="6 months">6 Months</option>
                    <option value="1 year">1 Year</option>
                    <option value="2 years">2 Years</option>
                    <option value="3 years">3 Years</option>
                    <option value="5 years">5 Years</option>
                    <option value="10 years">10 Years</option>
                  </select>

                  <p className="mt-2 text-xs text-slate-400">
                    Choose when you want to achieve your goal.
                  </p>
                </div>

                
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          d="M12 3v18m9-9H3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                        Your target
                      </p>

                      <p className="mt-1 break-words text-lg font-extrabold text-indigo-900">
                        {formik.values.requiredAmount
                          ? `₹${Number(
                              formik.values.requiredAmount
                            ).toLocaleString("en-IN")}`
                          : "₹0"}
                      </p>

                    </div>

                  </div>

                  <div className="mt-3 border-t border-indigo-100 pt-3">

                    <p className="text-xs leading-5 text-indigo-700">
                      💡 Tip: Break your target into smaller monthly savings
                      milestones to make your goal easier to achieve.
                    </p>

                  </div>

                </div>

                
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-200 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl active:translate-y-0"
                >
                  <svg
                    className="h-5 w-5 transition-transform group-hover:scale-110"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M5 12h14m-7-7 7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  Save financial goal
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">

                  <svg
                    className="h-4 w-4 shrink-0 text-emerald-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M12 3 4.5 6v5c0 4.5 3.2 7.8 7.5 10 4.3-2.2 7.5-5.5 7.5-10V6z"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m9 12 2 2 4-4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  Your goals, your future. Start planning today.

                </p>

              </form>
            </div>
          </section>
        </div>

       
        <footer className="mx-auto mt-12 max-w-6xl border-t border-indigo-100/80 pt-6 text-center text-xs text-slate-400 sm:mt-16">
          © {new Date().getFullYear()} Finansio. Make every rupee count.
        </footer>

      </main>
    </div>
  );
};

export default FinancePlanning;