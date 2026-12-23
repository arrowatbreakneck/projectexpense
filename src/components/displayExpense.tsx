
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  // FaHome,
  FaRedo,
  FaChartPie,
  FaWallet,
  FaFileAlt,
  FaPlusCircle,
   FaReceipt,
  FaBullseye,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaSpinner,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
} from "react-icons/fa";

const DisplayExpense = () => {
const navigate = useNavigate();

interface Expense {
  _id: string;
  amount: number;
  date: string;
  category: string;
  isRecurring?: boolean;
}

  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({
    amount: "",
    category: "",
    date: "",
  });
  const [actionLoading, setActionLoading] = useState(false);

  // Fetch user expenses
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://backend-projectexpense.onrender.com/api/exp/displayingExpense",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Unable to fetch expenses. Please try again.");
      }

      const data = await response.json();
      setExpenses(Array.isArray(data) ? data : []);

    } catch (error) {
      console.error("Error fetching expenses:", error);
      
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  
  const handleEdit = (expense: Expense) => {
    const parsedDate = expense.date ? new Date(expense.date) : null;
    const dateValue = parsedDate && !isNaN(parsedDate.getTime())
      ? `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, "0")}-${String(parsedDate.getDate()).padStart(2, "0")}`
      : "";

    setEditingId(expense._id);
    setEditForm({
      amount: String(expense.amount),
      category: expense.category || "",
      date: dateValue,
    });
  };

  // Save the edited expense
  const handleUpdateExpense = async (id: string) => {
    if (!editForm.amount.trim() || !editForm.category.trim() || !editForm.date || Number(editForm.amount) <= 0) {
      alert("Please enter a valid amount, category, and date.");
      return;
    }

    try {
      setActionLoading(true);
      const response = await fetch("https://backend-projectexpense.onrender.com/api/exp/updateexpense", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({
          _id: id,
          amount: Number(editForm.amount),
          category: editForm.category.trim(),
          date: editForm.date,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to update expense.");
      }

      setEditingId(null);
      await fetchExpenses();
      alert("Expense updated successfully!");
    } catch (error) {
      console.error("Error updating expense:", error);
      alert(error instanceof Error ? error.message : "Unable to update expense.");
    } finally {
      setActionLoading(false);
    }
  };

  // Delete the selected expense
  const handleDeleteExpense = async (id: string) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) return;

    try {
      setActionLoading(true);
      const response = await fetch("https://backend-projectexpense.onrender.com/api/exp/deleteexpense", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
        body: JSON.stringify({ _id: id }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Unable to delete expense.");
      }

      await fetchExpenses();
      alert("Expense deleted successfully!");
    } catch (error) {
      console.error("Error deleting expense:", error);
      alert(error instanceof Error ? error.message : "Unable to delete expense.");
    } finally {
      setActionLoading(false);
    }
  };

  
  const formatDate = (date:string|Date) => {
    if (!date) return "Date unavailable";

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) return "Invalid date";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  
  const formatAmount = (amount:number) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  
 const getCategoryIcon = (category: string) => {
  const icons = {
    grocery: "🛒",
    travel: "✈️",
    entertainment: "🎬",
    utilities: "💡",
    shopping: "🛍️",
    food: "🍽️",
    health: "💊",
    education: "📚",
    rent: "🏠",
    transport: "🚗",
  };

  const key = category?.toLowerCase() as keyof typeof icons;

  return icons[key] || "💳";
};

const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      "Budgeting": "/displaybudget",
      "Financial Planning": "/Goals",
       "Add Expenses": "/CreateExpense",
      // "Financial Report": "/financialReport",
      "all expenses": "/displayingExpense",
     
    };

    const route = routes[label];
    if (route) navigate(route);
  };

  const navItems = [
      { label: "Recurring Expense", icon: FaRedo },
      { label: "Budgeting", icon: FaWallet },
      { label: "Financial Planning", icon: FaChartPie },
       { label: "all expenses", icon:  FaReceipt },
      // { label: "Financial Report", icon: FaFileAlt },
      { label: "Add Expenses", icon: FaPlusCircle },
     
    ];

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">

      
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
                   "Budgeting": "/displaybudget",
                   "Financial Planning": "/Goals",
                    "all expenses": "/displayingExpense",
                  //  "Financial Report": "/financialReport",
                   "Add Expenses": "/CreateExpense",
                  
                 };
                 const active = location.pathname === routes[label];
                 const isAddexpenses = label === "Add Expenses";
                 const shortLabel: Record<string, string> = {
                   "Recurring Expense": "Recurring",
                   "Budgeting": "Budget",
                   "Financial Planning": "Planning",
                    "all expenses":"expenses",
                  //  "Financial Report": "Reports",
                   "Add Expenses": "Add expense",
                  
                 };
     
                 return (
                   <button
                     key={label}
                     type="button"
                     onClick={() => handleNavigation(label)}
                     aria-label={label}
                     aria-current={active ? "page" : undefined}
                     className={`group relative flex min-w-0 flex-col items-center justify-end gap-1.5 rounded-2xl px-0.5 py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                       isAddexpenses ? "-mt-8" : "min-h-[3.65rem]"
                     }`}
                   >
                     {isAddexpenses ? (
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
     
     
      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">

        {/* Background Decorations */}
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto max-w-7xl">

          {/* Page Heading */}
          <section className="mb-10 text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Your spending activity
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Every rupee,
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                accounted for.
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">
              Explore your expenses, understand your spending habits,
              and stay in control of your financial journey.
            </p>

          </section>

          {/* Expense Summary */}
          {!loading && !error && (
            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      Total expenses recorded
                    </p>
                    <h2 className="mt-2 text-3xl font-black text-indigo-700">
                      {expenses.length}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      All your saved transactions
                    </p>
                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
                    📋
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-slate-500">
                      Total amount spent
                    </p>
                    <h2 className="mt-2 break-words text-2xl font-black text-violet-700 sm:text-3xl">
                      ₹{formatAmount(
                        expenses.reduce(
                          (total, expense) =>
                            total + (Number(expense.amount) || 0),
                          0
                        )
                      )}
                    </h2>
                    <p className="mt-1 text-xs text-slate-400">
                      Across all recorded expenses
                    </p>
                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-2xl">
                    ✨₹
                  </div>
                </div>
              </div>

            </section>
          )}

          {/* Section Heading and Refresh */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <div>
              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Your expenses
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your personal transaction history
              </p>
            </div>

            <button
              type="button"
              onClick={fetchExpenses}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-sm font-bold text-indigo-600 shadow-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-4 w-4 ${loading ? "animate-spin" : ""}`}
              >
                <path
                  d="M20 7v5h-5M4 17v-5h5m-4-2a8 8 0 0 1 14-3l1 1M4 14l1 1a8 8 0 0 0 14-3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Refresh
            </button>

          </div>

          {/* Loading State */}
          {loading && (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-white bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="h-14 w-14 rounded-2xl bg-indigo-100" />
                    <div className="flex-1">
                      <div className="h-4 w-24 rounded bg-slate-200" />
                      <div className="mt-3 h-3 w-16 rounded bg-slate-100" />
                    </div>
                  </div>
                  <div className="mt-8 h-8 w-32 rounded bg-slate-200" />
                  <div className="mt-5 h-3 w-full rounded bg-slate-100" />
                </div>
              ))}

            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="rounded-3xl border border-red-100 bg-white px-6 py-12 text-center shadow-sm">
              <div className="text-5xl">⚠️</div>
              <h3 className="mt-4 text-xl font-extrabold text-slate-800">
                Something went wrong
              </h3>
              <p className="mt-2 text-sm text-slate-500">
                {error}
              </p>
              <button
                type="button"
                onClick={fetchExpenses}
                className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Try again
              </button>
            </div>
          )}

          {/* Empty State */}
          {!loading && !error && expenses.length === 0 && (
            <div className="rounded-3xl border border-white bg-white/80 px-6 py-14 text-center shadow-sm backdrop-blur-sm">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-4xl">
                💸
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-slate-800">
                No expenses yet!
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                Your expense journey starts here. Add your first expense
                and keep track of where your money goes.
              </p>

              <a
                href="/createExpense"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5"
              >
                <span>+</span>
                Add your first expense
              </a>

            </div>
          )}

          {/* Expense Cards */}
          {!loading && !error && expenses.length > 0 && (
            <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {expenses.map((expense) => (
                <article
                  key={expense._id}
                  className="group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-[0_10px_35px_-18px_rgba(49,46,129,0.25)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-18px_rgba(79,70,229,0.28)] sm:p-6"
                >
                  {/* Decorative circle */}
                  <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-gradient-to-br from-indigo-100 to-violet-100 opacity-70 transition-transform duration-300 group-hover:scale-125" />

                  {/* Card Header */}
                  <div className="relative flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-50 to-violet-100 text-2xl shadow-sm">
                        {getCategoryIcon(expense.category)}
                      </div>
                      <div className="min-w-0">
                        <h3 className="truncate text-base font-extrabold text-slate-800">
                          {expense.category || "Uncategorized"}
                        </h3>
                        <p className="mt-1 text-xs font-medium text-slate-400">Expense record</p>
                      </div>
                    </div>
                    <span className="relative shrink-0 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                      Expense
                    </span>
                  </div>

                  {editingId === expense._id ? (
                    <div className="relative mt-6 space-y-4">
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-500">Amount (₹)</label>
                        <input
                          type="number"
                          min="0.01"
                          step="0.01"
                          value={editForm.amount}
                          onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                          className="w-full rounded-xl border border-indigo-200 bg-indigo-50/50 px-3 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-500">Category</label>
                        <input
                          type="text"
                          value={editForm.category}
                          onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                          className="w-full rounded-xl border border-indigo-200 bg-indigo-50/50 px-3 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-500">Transaction Date</label>
                        <input
                          type="date"
                          value={editForm.date}
                          onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                          className="w-full rounded-xl border border-indigo-200 bg-indigo-50/50 px-3 py-3 text-sm font-semibold text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                        />
                      </div>
                      <div className="flex flex-col gap-2 pt-2 sm:flex-row">
                        <button
                          type="button"
                          disabled={actionLoading}
                          onClick={() => handleUpdateExpense(expense._id)}
                          className="flex-1 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-sm font-bold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {actionLoading ? "Saving..." : "Save Changes"}
                        </button>
                        <button
                          type="button"
                          disabled={actionLoading}
                          onClick={() => setEditingId(null)}
                          className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      {/* Amount */}
                      <div className="relative mt-7 border-b border-dashed border-slate-200 pb-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Amount spent</p>
                        <h2 className="mt-2 break-words text-3xl font-black tracking-tight text-indigo-700">
                          ₹{formatAmount(expense.amount)}
                        </h2>
                      </div>

                      {/* Date */}
                      <div className="relative mt-5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-slate-500">
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                              <rect x="3" y="5" width="18" height="16" rx="2" />
                              <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
                            </svg>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Transaction date</p>
                            <p className="mt-1 text-sm font-bold text-slate-700">{formatDate(expense.date)}</p>
                          </div>
                        </div>
                        <div className="text-indigo-400 transition-transform group-hover:translate-x-1">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
                            <path d="M5 12h14m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </div>
                      </div>

                      {/* Card Bottom */}
                      <div className="relative mt-5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-50 to-violet-50 px-3 py-3">
                        <span className="text-sm">✨</span>
                        <p className="text-xs font-semibold text-indigo-700">Every rupee counts towards your future.</p>
                      </div>

                      {/* Edit and Delete Buttons */}
                      <div className="relative mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <button
                          type="button"
                          disabled={actionLoading || editingId !== null}
                          onClick={() => handleEdit(expense)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm font-bold text-indigo-700 transition duration-200 hover:-translate-y-0.5 hover:border-indigo-400 hover:bg-indigo-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                            <path d="M12 20h9" strokeLinecap="round" />
                            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          Edit
                        </button>
                        <button
                          type="button"
                          disabled={actionLoading || editingId !== null}
                          onClick={() => handleDeleteExpense(expense._id)}
                          className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-bold text-red-600 transition duration-200 hover:-translate-y-0.5 hover:border-red-400 hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
                            <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v7m6-7v7" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                          Delete
                        </button>
                      </div>
                    </>
                  )}
                </article>
              ))}
            </section>
          )}

          {/* Footer */}
          <footer className="mx-auto mt-14 max-w-6xl border-t border-indigo-100/80 pt-6 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} Finansio. Make every rupee count.
          </footer>

        </div>
      </main>
    </div>
  );
};

export default DisplayExpense;
