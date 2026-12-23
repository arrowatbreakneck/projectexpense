
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import {
  // FaHome,
  FaRedo,
  FaChartPie,
  FaWallet,
  FaFileAlt,
  FaPlusCircle,
  FaBullseye,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaSpinner,
  FaEdit,
  FaTrash,
  FaSave,
  FaTimes,
} from "react-icons/fa";

interface Goal {
  _id: string;
  goal: string;
  requiredAmount: number;
  duration: string;
  UserId?: string;
}

const DisplayGoals = () => {
  const navigate = useNavigate();

  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  const token = localStorage.getItem("token");

  // FETCH GOALS
  const fetchGoals = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://backend-projectexpense.onrender.com/api/finplan/getGoals",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch goals");
      }

      const data = await response.json();

      setGoals(Array.isArray(data) ? data : data.goals || []);
    } catch (err) {
      console.error(err);
      setError("Unable to load your goals. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGoals();
  }, []);

  
  const formik = useFormik({
    initialValues: {
      goal: "",
      requiredAmount: "",
      duration: "",
    },
    validate: (values) => {
      const errors: {
        goal?: string;
        requiredAmount?: string;
        duration?: string;
      } = {};

      if (!values.goal.trim()) errors.goal = "Goal name is required";
      if (!values.requiredAmount || Number(values.requiredAmount) <= 0) {
        errors.requiredAmount = "Please enter a valid amount";
      }
      if (!values.duration.trim()) errors.duration = "Duration is required";

      return errors;
    },
    onSubmit: async (values) => {
      if (!editingGoal) return;

      try {
        setSaving(true);
        setActionError("");

        const response = await fetch(
          "https://backend-projectexpense.onrender.com/api/finplan/updateGoal",
          {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({
              _id: editingGoal._id,
              goal: values.goal.trim(),
              requiredAmount: Number(values.requiredAmount),
              duration: values.duration.trim(),
            }),
          }
        );

        if (!response.ok) throw new Error("Failed to update goal");

        const updatedGoal: Goal = {
          ...editingGoal,
          goal: values.goal.trim(),
          requiredAmount: Number(values.requiredAmount),
          duration: values.duration.trim(),
        };

        setGoals((prevGoals) =>
          prevGoals.map((item) =>
            item._id === editingGoal._id ? updatedGoal : item
          )
        );

        handleClose();
      } catch (err) {
        console.error(err);
        setActionError("Unable to update goal. Please try again.");
      } finally {
        setSaving(false);
      }
    },
  });

  
  const handleEdit = (goal: Goal) => {
    setActionError("");
    setEditingGoal(goal);
    formik.setValues({
      goal: goal.goal,
      requiredAmount: String(goal.requiredAmount),
      duration: goal.duration,
    });
    formik.setTouched({});
  };

  
  const handleClose = () => {
    setEditingGoal(null);
    setActionError("");
    formik.resetForm();
  };

 
  const handleDelete = async (id: string) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this financial goal?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(id);
      setActionError("");

      const response = await fetch(
        "https://backend-projectexpense.onrender.com/api/finplan/deleteGoal",
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            _id: id,
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete goal");
      }

      setGoals((prevGoals) =>
        prevGoals.filter((goal) => goal._id !== id)
      );
    } catch (err) {
      console.error(err);
      setActionError("Unable to delete goal. Please try again.");
    } finally {
      setDeletingId(null);
    }
  };

  const totalAmount = goals.reduce(
    (total, goal) => total + Number(goal.requiredAmount || 0),
    0
  );

  const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      "Budgeting": "/displaybudget",
      "Financial Planning": "/Goals",
      "Financial Report": "/financialReport",
      "Add goals": "/finplanning",
    };

    const route = routes[label];
    if (route) navigate(route);
  };

    const navItems = [
      { label: "Recurring Expense", icon: FaRedo },
      { label: "Budgeting", icon: FaWallet },
      { label: "Financial Planning", icon: FaChartPie },
      { label: "Financial Report", icon: FaFileAlt },
      { label: "Add goals", icon: FaPlusCircle },
    ];


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">

     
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
                   "Financial Report": "/financialReport",
                   "Add goals": "/finplanning",
                 };
                 const active = location.pathname === routes[label];
                 const isAddgoals = label === "Add goals";
                 const shortLabel: Record<string, string> = {
                   "Recurring Expense": "Recurring",
                   "Budgeting": "Budget",
                   "Financial Planning": "Planning",
                   "Financial Report": "Reports",
                   "Add goals": "Add goals",
                 };
     
                 return (
                   <button
                     key={label}
                     type="button"
                     onClick={() => handleNavigation(label)}
                     aria-label={label}
                     aria-current={active ? "page" : undefined}
                     className={`group relative flex min-w-0 flex-col items-center justify-end gap-1.5 rounded-2xl px-0.5 py-1.5 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 ${
                       isAddgoals ? "-mt-8" : "min-h-[3.65rem]"
                     }`}
                   >
                     {isAddgoals ? (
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
     

      
      <section className="px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-white/80 px-5 py-6 shadow-md sm:flex-row sm:px-8">

          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
              <FaBullseye />
            </div>

            <div>
              <h2 className="text-lg font-bold sm:text-xl">
                Set Your Financial Goals
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Create and manage your financial journey.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/finplanning")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
          >
            <FaPlusCircle />
            Create Goals
          </button>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* HERO */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl sm:p-9 lg:p-10">

          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10" />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-2 text-sm font-medium tracking-wide text-indigo-100">
              YOUR FINANCIAL GOALS
            </p>

            <h1 className="text-2xl font-extrabold sm:text-3xl lg:text-4xl">
              Turn Your Plans Into Progress
            </h1>

            <p className="mt-3 text-sm leading-6 text-indigo-100 sm:text-base">
              Manage your savings goals, update your targets,
              and stay focused on your financial future.
            </p>
          </div>

          <FaBullseye className="absolute bottom-5 right-8 hidden text-8xl text-white/15 sm:block" />
        </section>

        {/* ACTION ERROR */}
        {actionError && !editingGoal && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {actionError}
          </div>
        )}

        {/* LOADING */}
        {loading && (
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl bg-white/80 shadow-lg">
            <div className="flex flex-col items-center gap-4">
              <FaSpinner className="animate-spin text-3xl text-indigo-600" />
              <p className="font-medium text-slate-500">
                Loading your goals...
              </p>
            </div>
          </div>
        )}

        {/* ERROR */}
        {!loading && error && (
          <div className="rounded-3xl bg-white p-8 text-center shadow-lg">
            <h3 className="text-xl font-bold">Something went wrong</h3>
            <p className="mt-3 text-sm text-slate-500">{error}</p>

            <button
              onClick={fetchGoals}
              className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* EMPTY STATE */}
        {!loading && !error && goals.length === 0 && (
          <div className="rounded-3xl border border-indigo-100 bg-white/90 p-8 text-center shadow-lg sm:p-12">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-3xl text-indigo-600">
              <FaBullseye />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold">
              No Goals Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
              You haven't created any financial goals yet.
              Start by creating your first goal!
            </p>

            <button
              onClick={() => navigate("/finplanning")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-md"
            >
              <FaPlusCircle />
              Create Your First Goal
            </button>
          </div>
        )}

        {/* GOAL CONTENT */}
        {!loading && !error && goals.length > 0 && (
          <>
            {/* SUMMARY CARDS */}
            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <div className="rounded-2xl border border-indigo-100 bg-white p-5 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-lg text-indigo-600">
                    <FaBullseye />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Total Goals
                    </p>
                    <p className="mt-1 text-2xl font-extrabold">
                      {goals.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-white p-5 shadow-md">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-lg text-violet-600">
                    <FaMoneyBillWave />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Total Required Amount
                    </p>
                    <p className="mt-1 break-words text-xl font-extrabold text-indigo-700 sm:text-2xl">
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-md sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-lg text-sky-600">
                    <FaBullseye />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-400">
                      Status
                    </p>
                    <p className="mt-1 text-lg font-extrabold">
                      Keep Going!
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* GOAL CARDS */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

              {goals.map((goal) => (
                <article
                  key={goal._id}
                  className="group relative overflow-hidden rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-indigo-100/60 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7"
                >
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-100/70 transition group-hover:scale-125" />

                  {/* GOAL NAME */}
                  <div className="relative z-10 flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg text-white shadow-md">
                      <FaBullseye />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        Financial Goal
                      </p>
                      <h3 className="break-words text-lg font-extrabold text-slate-800 sm:text-xl">
                        {goal.goal}
                      </h3>
                    </div>
                  </div>

                  {/* REQUIRED AMOUNT */}
                  <div className="relative z-10 mt-7 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Required Amount
                    </p>

                    <p className="mt-1 break-words text-2xl font-extrabold text-indigo-700 sm:text-3xl">
                      ₹{Number(goal.requiredAmount).toLocaleString("en-IN")}
                    </p>
                  </div>

                  {/* DURATION */}
                  <div className="relative z-10 mt-5 flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-4">
                    <FaCalendarAlt className="shrink-0 text-lg text-indigo-500" />

                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">
                        Duration
                      </p>
                      <p className="break-words text-sm font-semibold text-slate-700">
                        {goal.duration}
                      </p>
                    </div>
                  </div>

                  {/* EDIT AND DELETE BUTTONS */}
                  <div className="relative z-10 mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5">

                    <button
                      type="button"
                      onClick={() => handleEdit(goal)}
                      className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-indigo-50 px-2 py-3 text-sm font-bold text-indigo-700 transition hover:bg-indigo-100 sm:px-4"
                    >
                      <FaEdit />
                      Edit
                    </button>

                    <button
                      type="button"
                      disabled={deletingId === goal._id}
                      onClick={() => handleDelete(goal._id)}
                      className="flex min-w-0 items-center justify-center gap-2 rounded-xl bg-red-50 px-2 py-3 text-sm font-bold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50 sm:px-4"
                    >
                      {deletingId === goal._id ? (
                        <FaSpinner className="animate-spin" />
                      ) : (
                        <FaTrash />
                      )}
                      {deletingId === goal._id ? "Deleting..." : "Delete"}
                    </button>

                  </div>
                </article>
              ))}

            </section>
          </>
        )}

        <footer className="py-8 text-center text-xs text-slate-400">
          Made for a clearer view of your finances.
        </footer>
      </main>

      {/* EDIT MODAL */}
      {editingGoal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/60 px-4 py-6 backdrop-blur-sm">

          <div className="my-auto w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8">

            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                  Edit Financial Goal
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your goal details.
                </p>
              </div>

              <button
                type="button"
                onClick={handleClose}
                disabled={saving}
                aria-label="Close edit form"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 transition hover:bg-red-100 hover:text-red-600"
              >
                <FaTimes />
              </button>
            </div>

            {/* EDIT FORM */}
            <form onSubmit={formik.handleSubmit} className="space-y-5">

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Goal Name
                </label>

                <input
                  type="text"
                  name="goal"
                  value={formik.values.goal}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter your financial goal"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                {formik.touched.goal && formik.errors.goal && (
                  <p className="mt-1 text-sm text-red-500">{formik.errors.goal}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Required Amount (₹)
                </label>

                <input
                  type="number"
                  name="requiredAmount"
                  value={formik.values.requiredAmount}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Enter required amount"
                  min="1"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                {formik.touched.requiredAmount && formik.errors.requiredAmount && (
                  <p className="mt-1 text-sm text-red-500">{formik.errors.requiredAmount}</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Duration
                </label>

                <input
                  type="text"
                  name="duration"
                  value={formik.values.duration}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  placeholder="Example: 2 years"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
                {formik.touched.duration && formik.errors.duration && (
                  <p className="mt-1 text-sm text-red-500">{formik.errors.duration}</p>
                )}
              </div>

              {actionError && (
                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600">
                  {actionError}
                </p>
              )}

              {/* MODAL BUTTONS */}
              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">

                <button
                  type="button"
                  onClick={handleClose}
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-600 transition hover:bg-slate-100 disabled:opacity-50"
                >
                  <FaTimes />
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3 font-semibold text-white shadow-md transition hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {saving ? (
                    <>
                      <FaSpinner className="animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <FaSave />
                      Save Changes
                    </>
                  )}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default DisplayGoals;
