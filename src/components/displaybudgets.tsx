import { useEffect, useState,useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import {
  FaEdit,
  FaTrash,
  FaWallet,
  FaCalendarAlt,
  FaTag,
  FaMoneyBillWave,
  FaPlus,
  FaRedo,
  FaChartPie,
  FaFileAlt,
  FaPlusCircle,
  FaHome,
  FaCog,
  FaSignOutAlt ,
} from "react-icons/fa";

interface Budget {
  _id: string;
  amount: number;
  period: string;
  category: string;
}

interface UpdateBudgetValues {
  amount: string;
  period: string;
  category: string;
}

const DisplayBudget = () => {
  const navigate = useNavigate();
  const location = useLocation();

   const [settingsOpen, setSettingsOpen] = useState(false);
    const [showSignOutForm, setShowSignOutForm] = useState(false);
    const settingsRef = useRef<HTMLDivElement | null>(null);

const navItems = [
    { label: "Recurring Expense", icon: FaRedo },
    { label: "Budgeting", icon: FaWallet },
    { label: "Financial Planning", icon: FaChartPie },
    { label: "Financial Report", icon: FaFileAlt },
    { label: "Add Expense", icon: FaPlusCircle },
];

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

  const Navbar = () => (
    <>
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
              <div className="relative mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:px-8">
                <div className="flex items-center gap-3">
                  <div >
                   
                  </div>
       
                 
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
      
                
                {/* <div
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
      className="absolute right-0 top-14 z-[100] w-48 rounded-xl border border-slate-200 bg-white p-3 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200"
      role="menu"
    >
      <button
        type="button"
        role="menuitem"
        onClick={() => {
          setSettingsOpen(false);
          setShowSignOutForm(true);
        }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-rose-500 to-red-600 px-4 py-2.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg"
      >
        <FaSignOutAlt />
        Sign Out
      </button>
    </div>
  // )} */}
{/* </div> */}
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
    </>
  );

  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingBudgetId, setEditingBudgetId] = useState<string | null>(null);
  const [deletingBudgetId, setDeletingBudgetId] = useState<string | null>(
    null
  );

  // ---------------------------------------
  // FETCH BUDGETS
  // ---------------------------------------

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://backend-projectexpense.onrender.com/api/budget/displaybudgets",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch budgets.");
      }

      const data = await response.json();

      setBudgets(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error fetching budgets:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to fetch budgets."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgets();
  }, []);

  // ---------------------------------------
  // FORMAT AMOUNT
  // ---------------------------------------

  const formatAmount = (amount: number) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // ---------------------------------------
  // PERIOD ICON
  // ---------------------------------------

  // const getPeriodIcon = (period: string) => {
  //   switch (period?.toLowerCase()) {
  //     case "weekly":
  //       return "📅";
  //     case "monthly":
  //       return "🗓️";
  //     case "annually":
  //       return "📊";
  //     default:
  //       return "💰";
  //   }
  // };

  // ---------------------------------------
  // TOTAL BUDGET
  // ---------------------------------------

  const totalBudget = budgets.reduce(
    (total, budget) => total + Number(budget.amount || 0),
    0
  );

  // ---------------------------------------
  // DELETE BUDGET
  // ---------------------------------------

  const deleteBudget = async (budgetId: string) => {
    try {
      setDeletingBudgetId(budgetId);
      setError("");

      const response = await fetch(
        "https://backend-projectexpense.onrender.com/api/budget/deletebudget",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            budgetId: budgetId,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete budget."
        );
      }

      // Remove deleted budget immediately
      setBudgets((previousBudgets) =>
        previousBudgets.filter(
          (budget) => budget._id !== budgetId
        )
      );

    } catch (error) {
      console.error("Delete budget error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to delete budget."
      );
    } finally {
      setDeletingBudgetId(null);
    }
  };

  // ---------------------------------------
  // START UPDATE
  // ---------------------------------------

  const startUpdate = (budgetId: string) => {
    setEditingBudgetId(budgetId);
    setError("");
  };

  // ---------------------------------------
  // CANCEL UPDATE
  // ---------------------------------------

  const cancelUpdate = () => {
    setEditingBudgetId(null);
    setError("");
  };

  // ---------------------------------------
  // UPDATE BUDGET
  // ---------------------------------------

  const updateBudget = async (
    budgetId: string,
    values: UpdateBudgetValues
  ) => {
    try {
      setError("");

      const response = await fetch(
        "https://backend-projectexpense.onrender.com/api/budget/updatebudget",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            budgetId: budgetId,
            amount: Number(values.amount),
            period: values.period,
            category: values.category,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update budget."
        );
      }

      // Update card immediately
      setBudgets((previousBudgets) =>
        previousBudgets.map((budget) =>
          budget._id === budgetId
            ? {
                ...budget,
                amount: Number(values.amount),
                period: values.period,
                category: values.category,
              }
            : budget
        )
      );

      setEditingBudgetId(null);

    } catch (error) {
      console.error("Update budget error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to update budget."
      );
    }
  };

  // ---------------------------------------
  // LOADING
  // ---------------------------------------

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100">

        <Navbar />

        {/* LOADING CONTENT */}
        <main className="mx-auto max-w-7xl px-4 pb-32 pt-10 sm:px-6 lg:px-8 lg:pb-10">

          <div className="mb-10 animate-pulse text-center">
            <div className="mx-auto h-5 w-40 rounded-full bg-indigo-200" />
            <div className="mx-auto mt-5 h-12 max-w-md rounded-lg bg-slate-200" />
            <div className="mx-auto mt-4 h-5 max-w-xl rounded bg-slate-200" />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-3xl bg-white p-6 shadow-lg"
              >
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-indigo-100" />

                  <div className="flex-1">
                    <div className="h-4 w-24 rounded bg-slate-200" />
                    <div className="mt-3 h-3 w-16 rounded bg-slate-100" />
                  </div>
                </div>

                <div className="mt-7 h-10 w-36 rounded bg-slate-200" />

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="h-20 rounded-2xl bg-indigo-50" />
                  <div className="h-20 rounded-2xl bg-violet-50" />
                </div>
              </div>
            ))}

          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">

      <Navbar />

      
      <main className="mx-auto w-full max-w-7xl px-4 pb-32 pt-8 sm:px-6 sm:pt-12 lg:px-8 lg:pb-8">

       
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200/60 sm:p-9 lg:p-10">

          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10" />

          <div className="pointer-events-none absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-violet-300/20" />

          <div className="relative z-10 max-w-3xl">

            <p className="mb-2 text-sm font-medium tracking-wide text-indigo-100">
              YOUR BUDGET DASHBOARD
            </p>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              Plan your money,
              <span className="block text-indigo-100">
                shape your future.
              </span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-6 text-indigo-100 sm:text-base">
              Keep your budgets organized, track your spending limits,
              and stay in control of your financial goals.
            </p>

          </div>

          <FaWallet className="absolute bottom-5 right-6 hidden text-7xl text-white/15 sm:block lg:right-12 lg:text-8xl" />

        </section>

        
        {error && (
          <div className="mb-6 rounded-2xl border border-red-100 bg-red-50 px-5 py-4 text-sm font-medium text-red-600">
            <div className="flex flex-wrap items-center justify-between gap-3">

              <span>
                {error}
              </span>

              <button
                type="button"
                onClick={() => setError("")}
                className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-red-600 shadow-sm hover:bg-red-100"
              >
                Dismiss
              </button>

            </div>
          </div>
        )}

        

        <section className="mb-8 grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* TOTAL BUDGETS */}

          <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-lg shadow-indigo-100/60 transition hover:-translate-y-1 hover:shadow-xl sm:p-6">

            <div className="flex items-center justify-between gap-4">

              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Budgets
                </p>

                <h2 className="mt-2 text-3xl font-black text-indigo-700 sm:text-4xl">
                  {budgets.length}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Active budget plans
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-100 text-2xl text-indigo-600">
                <FaWallet />
              </div>

            </div>

          </div>

          {/* TOTAL AMOUNT */}

          <div className="rounded-3xl border border-white bg-white/90 p-5 shadow-lg shadow-violet-100/60 transition hover:-translate-y-1 hover:shadow-xl sm:p-6">

            <div className="flex items-center justify-between gap-4">

              <div>
                <p className="text-sm font-semibold text-slate-500">
                  Total Budget Amount
                </p>

                <h2 className="mt-2 break-words text-2xl font-black text-violet-700 sm:text-4xl">
                  ₹{formatAmount(totalBudget)}
                </h2>

                <p className="mt-1 text-xs text-slate-400">
                  Across your budget plans
                </p>
              </div>

              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-2xl text-violet-600">
                <FaMoneyBillWave />
              </div>

            </div>

          </div>

        </section>


        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <h2 className="text-2xl font-extrabold text-slate-800">
              Your Budgets
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Manage your spending limits and financial plans.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">

            <button
              type="button"
              onClick={() => navigate("/CreateBudget")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
            >
              <FaPlus />
              Create New Budget
            </button>

            <button
              type="button"
              onClick={fetchBudgets}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-white px-5 py-3 text-sm font-bold text-indigo-600 shadow-sm transition hover:bg-indigo-50 sm:w-auto"
            >
              <FaRedo />
              Refresh
            </button>

          </div>

        </div>

       

        {budgets.length === 0 && !error && (
          <div className="rounded-3xl border border-white bg-white/90 px-6 py-14 text-center shadow-lg">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-3xl text-indigo-600">
              <FaWallet />
            </div>

            <h3 className="mt-6 text-2xl font-extrabold text-slate-800">
              No budgets yet!
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              Start planning your finances by creating your first budget.
            </p>

            <button
              type="button"
              onClick={() => navigate("/CreateBudget")}
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5"
            >
              <FaPlus />
              Create Your First Budget
            </button>

          </div>
        )}

        {/* ==========================================
            BUDGET CARDS
        ========================================== */}

        {budgets.length > 0 && (
          <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">

            {budgets.map((budget) => (

              <article
                key={budget._id}
                className="group relative overflow-hidden rounded-3xl border border-white bg-white/90 shadow-lg shadow-indigo-100/50 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-200/60"
              >

                {/* Decorative circles */}

                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 opacity-80 transition duration-500 group-hover:scale-125" />

                <div className="pointer-events-none absolute -bottom-16 -left-16 h-36 w-36 rounded-full bg-indigo-50" />

                {/* ---------------------------------------
                    NORMAL CARD
                --------------------------------------- */}

                {editingBudgetId !== budget._id && (

                  <div className="relative p-5 sm:p-6">

                    {/* CARD HEADER */}

                    <div className="flex items-start justify-between gap-3">

                      <div className="flex min-w-0 items-center gap-3">

                        <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl text-white shadow-lg shadow-indigo-200">
                          <FaWallet />
                        </div>

                        <div className="min-w-0">

                          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-indigo-500 sm:text-xs">
                            Category
                          </p>

                          <h3 className="mt-1 truncate text-lg font-black text-slate-800 sm:text-xl">
                            {budget.category}
                          </h3>

                        </div>

                      </div>

                      <span className="shrink-0 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-indigo-600 sm:text-xs">
                        Budget
                      </span>

                    </div>

                    {/* AMOUNT */}

                    <div className="mt-6 rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-5 text-white shadow-lg shadow-indigo-200/50">

                      <div className="flex items-center justify-between gap-3">

                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-100 sm:text-xs">
                            Budget Amount
                          </p>

                          <h2 className="mt-2 break-words text-3xl font-black sm:text-4xl">
                            ₹{formatAmount(budget.amount)}
                          </h2>
                        </div>

                       

                      </div>

                    </div>

                    {/* DETAILS */}

                    <div className="mt-5 grid grid-cols-2 gap-3">

                      {/* CATEGORY */}

                      <div className="rounded-2xl border border-indigo-100 bg-indigo-50/80 p-3.5">

                        <div className="flex items-center gap-2">

                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm text-indigo-600 shadow-sm">
                            <FaTag />
                          </div>

                          <div className="min-w-0">

                            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                              Category
                            </p>

                            <p className="mt-1 truncate text-sm font-extrabold text-slate-700">
                              {budget.category}
                            </p>

                          </div>

                        </div>

                      </div>

                      {/* PERIOD */}

                      <div className="rounded-2xl border border-violet-100 bg-violet-50/80 p-3.5">

                        <div className="flex items-center gap-2">

                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm text-violet-600 shadow-sm">
                            <FaCalendarAlt />
                          </div>

                          <div className="min-w-0">

                            <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                              Period
                            </p>

                            <p className="mt-1 truncate text-sm font-extrabold text-slate-700">
                              {budget.period}
                            </p>

                          </div>

                        </div>

                      </div>

                    </div>

                    {/* ACTION BUTTONS */}

                    <div className="mt-5 grid grid-cols-2 gap-3">

                      {/* UPDATE */}

                      <button
                        type="button"
                        onClick={() => startUpdate(budget._id)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-3 text-xs font-bold text-indigo-600 transition hover:-translate-y-0.5 hover:bg-indigo-100 hover:shadow-md sm:rounded-2xl sm:py-3.5 sm:text-sm"
                      >
                        <FaEdit />
                        Update
                      </button>

                      {/* DELETE */}

                      <button
                        type="button"
                        onClick={() => deleteBudget(budget._id)}
                        disabled={
                          deletingBudgetId === budget._id
                        }
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-xs font-bold text-red-600 transition hover:-translate-y-0.5 hover:bg-red-100 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 sm:rounded-2xl sm:py-3.5 sm:text-sm"
                      >

                        {deletingBudgetId === budget._id ? (
                          <>
                            <span className="h-4 w-4 animate-spin rounded-full border-2 border-red-300 border-t-red-600" />
                            Deleting...
                          </>
                        ) : (
                          <>
                            <FaTrash />
                            Delete
                          </>
                        )}

                      </button>

                    </div>

                    {/* FOOTER */}

                    <div className="mt-5 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-50 px-4 py-3">

                      <p className="text-[10px] font-semibold leading-5 text-indigo-700 sm:text-xs">
                        ✨ Smart planning today creates financial freedom tomorrow.
                      </p>

                    </div>

                  </div>

                )}

                {/* ---------------------------------------
                    FORMIK UPDATE FORM
                --------------------------------------- */}

                {editingBudgetId === budget._id && (

                  <Formik<UpdateBudgetValues>
                    initialValues={{
                      amount: String(budget.amount),
                      period: budget.period || "",
                      category: budget.category || "",
                    }}
                    enableReinitialize
                    onSubmit={(values) =>
                      updateBudget(budget._id, values)
                    }
                  >

                    {({ isSubmitting }) => (

                      <Form className="relative p-5 sm:p-6">

                        {/* FORM HEADER */}

                        <div className="mb-6">

                          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-xl text-indigo-600">
                            <FaEdit />
                          </div>

                          <h3 className="mt-5 text-2xl font-black text-slate-800">
                            Update Budget
                          </h3>

                          <p className="mt-1 text-sm leading-6 text-slate-500">
                            Update your amount, category and budget period.
                          </p>

                        </div>

                        {/* AMOUNT */}

                        <div>

                          <label
                            htmlFor={`amount-${budget._id}`}
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Budget Amount
                          </label>

                          <div className="relative">

                            <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-bold text-indigo-500">
                              ₹
                            </span>

                            <Field
                              id={`amount-${budget._id}`}
                              name="amount"
                              type="number"
                              min="0.01"
                              step="0.01"
                              placeholder="Enter budget amount"
                              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-9 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                            />

                          </div>

                          <ErrorMessage
                            name="amount"
                            component="p"
                            className="mt-1 text-xs font-semibold text-red-500"
                          />

                        </div>

                        {/* CATEGORY */}

                        <div className="mt-5">

                          <label
                            htmlFor={`category-${budget._id}`}
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Category
                          </label>

                          <Field
                            id={`category-${budget._id}`}
                            name="category"
                            type="text"
                            placeholder="Enter budget category"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                          />

                          <ErrorMessage
                            name="category"
                            component="p"
                            className="mt-1 text-xs font-semibold text-red-500"
                          />

                        </div>

                        {/* PERIOD */}

                        <div className="mt-5">

                          <label
                            htmlFor={`period-${budget._id}`}
                            className="mb-2 block text-sm font-semibold text-slate-700"
                          >
                            Period
                          </label>

                          <Field
                            as="select"
                            id={`period-${budget._id}`}
                            name="period"
                            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
                          >

                            <option value="">
                              Select period
                            </option>

                            <option value="Weekly">
                              Weekly
                            </option>

                            <option value="Monthly">
                              Monthly
                            </option>

                            <option value="Annually">
                              Annually
                            </option>

                          </Field>

                          <ErrorMessage
                            name="period"
                            component="p"
                            className="mt-1 text-xs font-semibold text-red-500"
                          />

                        </div>

                        {/* BUTTONS */}

                        <div className="mt-6 grid grid-cols-2 gap-3">

                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60 sm:rounded-2xl sm:py-3.5 sm:text-sm"
                          >

                            {isSubmitting ? (
                              <>
                                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                                Saving...
                              </>
                            ) : (
                              <>
                                <FaEdit />
                                Save Changes
                              </>
                            )}

                          </button>

                          <button
                            type="button"
                            onClick={cancelUpdate}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-600 transition hover:bg-slate-100 sm:rounded-2xl sm:py-3.5 sm:text-sm"
                          >
                            Cancel
                          </button>

                        </div>

                      </Form>

                    )}

                  </Formik>

                )}

              </article>

            ))}

          </section>
        )}

        {/* FOOTER */}

        <footer className="py-8 text-center text-xs text-slate-400">
          Made for a clearer view of your finances.
        </footer>

      </main>

    </div>
  );
};

export default DisplayBudget;