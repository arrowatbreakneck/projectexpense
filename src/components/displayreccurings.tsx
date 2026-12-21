
import {  useRef,useEffect, useState } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import {
  
  FaRedo,
  
  FaChartPie,
  FaWallet,
  FaFileAlt,
  FaPlusCircle,
  FaUserEdit,
  FaEnvelope,
  FaCamera,
  
  
  FaCog,
  FaSignOutAlt,
  FaLock,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaHourglassHalf,
  FaCheckCircle,
  FaPlus,
  FaSyncAlt,
  FaClock,
  FaEdit,
  FaTrash,
  FaTimes,
  FaSave,
} from "react-icons/fa";

interface RecurringExpense {
  _id: string;
  amount: number;
  numberofPayments: number;
  remainingPayments: number;
  dateofEmi: string;
  nextDueDate: string;
  EmiIntrivals: string;
  active?: boolean;
}

interface EditForm {
  amount: string;
  numberofPayments: string;
  dateofEmi: string;
  EmiIntrivals: string;
}

const API = "https://backend-projectexpense.onrender.com/api/recc";

const DisplayReccuringExpense = () => {
  const navigate = useNavigate();
  const location = useLocation();

   const [settingsOpen, setSettingsOpen] = useState(false);
    const [showSignOutForm, setShowSignOutForm] = useState(false);
    const settingsRef = useRef<HTMLDivElement | null>(null);
   

  const [recurringExpenses, setRecurringExpenses] = useState<
    RecurringExpense[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editingExpense, setEditingExpense] =
    useState<RecurringExpense | null>(null);

  const [editForm, setEditForm] = useState<EditForm>({
    amount: "",
    numberofPayments: "",
    dateofEmi: "",
    EmiIntrivals: "monthly",
  });

  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] =
    useState<RecurringExpense | null>(null);
  const [actionError, setActionError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const getToken = () => localStorage.getItem("token");

  const fetchRecurringExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API}/getRecc`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${getToken()}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to fetch recurring expenses."
        );
      }

      const expenses = Array.isArray(data)
        ? data
        : data.recurringExpenses ||
          data.reccuringExpenses ||
          data.recurringExpense ||
          [];

      setRecurringExpenses(expenses);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while fetching expenses."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecurringExpenses();
  }, []);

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

  const formatDate = (date: string) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) return "Not available";

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const formatAmount = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const formatInterval = (interval: string) => {
    if (!interval) return "Not specified";
    return interval.charAt(0).toUpperCase() + interval.slice(1);
  };

  const getProgress = (expense: RecurringExpense) => {
    if (!expense.numberofPayments) return 0;

    const completed =
      expense.numberofPayments - expense.remainingPayments;

    return Math.min(
      100,
      Math.max(0, (completed / expense.numberofPayments) * 100)
    );
  };

  const getStatus = (expense: RecurringExpense) => {
    if (expense.active === false || expense.remainingPayments <= 0) {
      return "Completed";
    }

    return "Active";
  };

  
  const handleEdit = (expense: RecurringExpense) => {
    setEditingExpense(expense);
    setActionError("");
    setEditForm({
      amount: String(expense.amount),
      numberofPayments: String(expense.numberofPayments),
      dateofEmi: expense.dateofEmi
        ? new Date(expense.dateofEmi).toISOString().split("T")[0]
        : "",
      EmiIntrivals: expense.EmiIntrivals || "monthly",
    });
  };

  // Update recurring EMI
  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!editingExpense) return;

    const amount = Number(editForm.amount);
    const payments = Number(editForm.numberofPayments);

    if (!Number.isFinite(amount) || amount <= 0) {
      setActionError("Please enter a valid EMI amount.");
      return;
    }

    if (!Number.isInteger(payments) || payments <= 0) {
      setActionError("Please enter a valid number of payments.");
      return;
    }

    if (!editForm.dateofEmi) {
      setActionError("Please select the first EMI date.");
      return;
    }

    try {
      setSaving(true);
      setActionError("");

      const response = await fetch(`${API}/editReccurings`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({
          _id: editingExpense._id,
          amount,
          numberofPayments: payments,
          dateofEmi: editForm.dateofEmi,
          EmiIntrivals: editForm.EmiIntrivals,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update EMI.");
      }

      setEditingExpense(null);
      setSuccessMessage("Recurring EMI updated successfully!");
      await fetchRecurringExpenses();
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Failed to update EMI."
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete recurring EMI
  const handleDelete = async () => {
    if (!confirmDelete) return;

    const id = confirmDelete._id;

    try {
      setDeletingId(id);
      setActionError("");

      const response = await fetch(`${API}/deleteReccuring`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${getToken()}`,
        },
        body: JSON.stringify({ _id: id }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to delete EMI.");
      }

      setRecurringExpenses((prev) =>
        prev.filter((expense) => expense._id !== id)
      );

      setConfirmDelete(null);
      setSuccessMessage("Recurring EMI deleted successfully!");
    } catch (err) {
      setActionError(
        err instanceof Error ? err.message : "Failed to delete EMI."
      );
    } finally {
      setDeletingId(null);
    }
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

      {/* Navbar */}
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
      <main className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">

        {/* Heading */}
        <section className="mb-7">
          <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
            <FaRedo />
            EMI Management
          </div>

          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
            Recurring Expenses
          </h1>

          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
            Keep track of your recurring EMIs, payment schedules, and upcoming dues in one place.
          </p>
        </section>

        {/* Create New */}
        <section className="mb-9">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200/60 sm:flex sm:items-center sm:justify-between sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />

            <div className="relative z-10 mb-5 sm:mb-0">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">
                Stay financially organized
              </p>
              <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                Manage your EMI schedules
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-indigo-100">
                Add a new recurring payment and keep your financial commitments organized.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/reccExp")}
              className="relative z-10 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-700 shadow-lg transition hover:-translate-y-1 hover:bg-indigo-50 sm:w-auto"
            >
              <FaPlus />
              Create New Recurring Expense
            </button>
          </div>
        </section>

        {/* Success Message */}
        {successMessage && (
          <div className="mb-5 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-semibold text-emerald-700">
            <span>{successMessage}</span>
            <button onClick={() => setSuccessMessage("")}>
              <FaTimes />
            </button>
          </div>
        )}

        {/* Action Error */}
        {actionError && !editingExpense && !confirmDelete && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {actionError}
          </div>
        )}

        {/* Summary */}
        {!loading && !error && recurringExpenses.length > 0 && (
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

            <div className="rounded-2xl border border-indigo-100 bg-white/90 p-5 shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">Total Schedules</p>
                <FaRedo className="text-xl text-indigo-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold">
                {recurringExpenses.length}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white/90 p-5 shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">Active Schedules</p>
                <FaSyncAlt className="text-xl text-emerald-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold">
                {recurringExpenses.filter(
                  (expense) => getStatus(expense) === "Active"
                ).length}
              </p>
            </div>

            <div className="rounded-2xl border border-violet-100 bg-white/90 p-5 shadow-md">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">Remaining Payments</p>
                <FaHourglassHalf className="text-xl text-violet-600" />
              </div>
              <p className="mt-3 text-3xl font-extrabold">
                {recurringExpenses.reduce(
                  (total, expense) =>
                    total + Math.max(0, expense.remainingPayments || 0),
                  0
                )}
              </p>
            </div>
          </section>
        )}

        {/* Loading */}
        {loading && (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl bg-white/80 shadow-lg">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="mt-4 font-semibold text-slate-600">
              Loading your recurring expenses...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-white p-8 text-center shadow-lg">
            <h3 className="text-lg font-bold">Unable to load recurring expenses</h3>
            <p className="mt-2 text-sm text-red-500">{error}</p>
            <button
              onClick={fetchRecurringExpenses}
              className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty */}
        {!loading && !error && recurringExpenses.length === 0 && (
          <div className="rounded-3xl border border-indigo-100 bg-white/80 px-5 py-14 text-center shadow-lg">
            <FaRedo className="mx-auto text-4xl text-indigo-600" />
            <h3 className="mt-6 text-xl font-extrabold">
              No recurring expenses yet!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Your EMI schedules will appear here once you create your first recurring expense.
            </p>
            <button
              onClick={() => navigate("/reccExp")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white"
            >
              <FaPlus />
              Create Your First EMI
            </button>
          </div>
        )}

        {/* EMI Cards */}
        {!loading && !error && recurringExpenses.length > 0 && (
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  Your EMI Schedules
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  View your payment details and progress.
                </p>
              </div>

              <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold text-indigo-700">
                {recurringExpenses.length} Schedules
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
              {recurringExpenses.map((expense) => {
                const progress = getProgress(expense);
                const status = getStatus(expense);

                return (
                  <article
                    key={expense._id}
                    className="group overflow-hidden rounded-3xl border border-white bg-white shadow-lg shadow-indigo-100/70 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                  >
                    {/* Header */}
                    <div className="relative bg-gradient-to-r from-indigo-600 to-violet-600 p-5 text-white">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">
                            EMI Amount
                          </p>
                          <h3 className="mt-2 break-words text-2xl font-extrabold sm:text-3xl">
                            {formatAmount(expense.amount)}
                          </h3>
                          <p className="mt-1 text-xs text-indigo-100">
                            {formatInterval(expense.EmiIntrivals)} payment
                          </p>
                        </div>

                        <FaCreditCard className="mt-2 shrink-0 text-2xl" />
                      </div>

                      <div className="mt-5 flex items-center justify-between">
                        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                          status === "Active"
                            ? "bg-emerald-400/20 text-emerald-100"
                            : "bg-white/20 text-white"
                        }`}>
                          {status === "Active" ? <FaSyncAlt /> : <FaCheckCircle />}
                          {status}
                        </span>
                        <span className="text-xs text-indigo-100">EMI Schedule</span>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="p-5 sm:p-6">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-indigo-50 p-3.5">
                          <div className="mb-2 flex items-center gap-2 text-indigo-500">
                            <FaCreditCard />
                            <span className="text-[10px] font-bold uppercase sm:text-[11px]">
                              Total Payments
                            </span>
                          </div>
                          <p className="text-xl font-extrabold">
                            {expense.numberofPayments}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-violet-50 p-3.5">
                          <div className="mb-2 flex items-center gap-2 text-violet-500">
                            <FaHourglassHalf />
                            <span className="text-[10px] font-bold uppercase sm:text-[11px]">
                              Remaining
                            </span>
                          </div>
                          <p className="text-xl font-extrabold">
                            {expense.remainingPayments}
                          </p>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mt-5">
                        <div className="mb-2 flex justify-between">
                          <span className="text-xs font-bold text-slate-600">
                            Payment Progress
                          </span>
                          <span className="text-xs font-extrabold text-indigo-600">
                            {Math.round(progress)}%
                          </span>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 transition-all duration-500"
                            style={{ width: `${progress}%` }}
                          />
                        </div>

                        <p className="mt-2 text-right text-[11px] text-slate-400">
                          {expense.numberofPayments - expense.remainingPayments} of {expense.numberofPayments} payments completed
                        </p>
                      </div>

                      {/* Dates */}
                      <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                        {[
                          {
                            label: "First EMI Date",
                            value: formatDate(expense.dateofEmi),
                            icon: <FaCalendarAlt />,
                            color: "bg-sky-50 text-sky-600",
                          },
                          {
                            label: "Next Due Date",
                            value: formatDate(expense.nextDueDate),
                            icon: <FaClock />,
                            color: "bg-amber-50 text-amber-600",
                          },
                          {
                            label: "EMI Interval",
                            value: formatInterval(expense.EmiIntrivals),
                            icon: <FaRedo />,
                            color: "bg-emerald-50 text-emerald-600",
                          },
                        ].map((item) => (
                          <div key={item.label} className="flex items-center justify-between gap-2">
                            <div className="flex min-w-0 items-center gap-2.5">
                              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                                {item.icon}
                              </div>
                              <span className="text-xs font-medium text-slate-500">
                                {item.label}
                              </span>
                            </div>
                            <span className="text-right text-xs font-bold text-slate-700">
                              {item.value}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Edit and Delete */}
                      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">
                        <button
                          type="button"
                          onClick={() => handleEdit(expense)}
                          className="flex items-center justify-center gap-2 rounded-xl bg-indigo-50 px-3 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100"
                        >
                          <FaEdit />
                          Edit
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setActionError("");
                            setConfirmDelete(expense);
                          }}
                          disabled={deletingId === expense._id}
                          className="flex items-center justify-center gap-2 rounded-xl bg-red-50 px-3 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:opacity-50"
                        >
                          <FaTrash />
                          Delete
                        </button>
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50/80 px-5 py-3.5">
                      <span className="text-xs font-semibold text-slate-400">
                        FINANSIO EMI TRACKER
                      </span>
                      <FaMoneyBillWave className="text-lg text-indigo-400" />
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        <footer className="py-9 text-center text-xs text-slate-400">
          Made for a clearer view of your finances.
        </footer>
      </main>

      {/* EDIT MODAL */}
      {editingExpense && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 p-3 backdrop-blur-sm sm:p-6">
          <div className="my-auto w-full max-w-lg rounded-3xl bg-white p-5 shadow-2xl sm:p-8">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700">
                  <FaEdit /> EDIT EMI
                </div>
                <h2 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                  Update Recurring EMI
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Modify your payment schedule details.
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingExpense(null);
                  setActionError("");
                }}
                className="rounded-xl bg-slate-100 p-3 text-slate-500 hover:bg-slate-200"
              >
                <FaTimes />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  EMI Amount (₹)
                </label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  required
                  value={editForm.amount}
                  onChange={(e) =>
                    setEditForm({ ...editForm, amount: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Number of Payments
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={editForm.numberofPayments}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      numberofPayments: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  First EMI Date
                </label>
                <input
                  type="date"
                  required
                  value={editForm.dateofEmi}
                  onChange={(e) =>
                    setEditForm({ ...editForm, dateofEmi: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  EMI Interval
                </label>
                <select
                  required
                  value={editForm.EmiIntrivals}
                  onChange={(e) =>
                    setEditForm({
                      ...editForm,
                      EmiIntrivals: e.target.value,
                    })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100"
                >
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                  <option value="monthly">Monthly</option>
                  <option value="yearly">Yearly</option>
                </select>
              </div>

              {actionError && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {actionError}
                </p>
              )}

              <div className="flex flex-col-reverse gap-3 pt-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setEditingExpense(null);
                    setActionError("");
                  }}
                  className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <FaSave />
                  {saving ? "Updating..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {confirmDelete && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-red-100 text-2xl text-red-600">
              <FaTrash />
            </div>

            <h2 className="mt-5 text-center text-xl font-extrabold text-slate-800">
              Delete Recurring EMI?
            </h2>

            <p className="mt-3 text-center text-sm leading-6 text-slate-500">
              Are you sure you want to delete this recurring EMI of{" "}
              <strong className="text-slate-800">
                {formatAmount(confirmDelete.amount)}
              </strong>
              ? This action cannot be undone.
            </p>

            {actionError && (
              <p className="mt-4 rounded-xl bg-red-50 p-3 text-center text-sm text-red-600">
                {actionError}
              </p>
            )}

            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  setConfirmDelete(null);
                  setActionError("");
                }}
                disabled={deletingId !== null}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-bold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deletingId !== null}
                className="w-full rounded-xl bg-red-600 px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-red-700 disabled:opacity-50"
              >
                {deletingId ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DisplayReccuringExpense;
