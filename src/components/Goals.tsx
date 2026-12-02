
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaChartPie,
  FaWallet,
  FaRedo,
  FaFileAlt,
  FaPlusCircle,
  FaBullseye,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaArrowRight,
  FaSpinner,
} from "react-icons/fa";

interface Goal {
  _id: string;
  goalName?: string;
  name?: string;
  title?: string;

  amount?: number;
  targetAmount?: number;
  target?: number;

  duration?: string;
  deadline?: string;
  date?: string;

  description?: string;
  category?: string;

  [key: string]: any;
}

const DisplayGoals = () => {
  const navigate = useNavigate();

  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchGoals = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "http://localhost:8000/api/finplan/getGoals",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch goals");
        }

        const data = await response.json();

        // Handles both:
        // 1. API returns an array directly
        // 2. API returns { goals: [...] }
        if (Array.isArray(data)) {
          setGoals(data);
        } else if (Array.isArray(data.goals)) {
          setGoals(data.goals);
        } else {
          setGoals([]);
        }
      } catch (err) {
        console.error("Error fetching goals:", err);
        setError("Unable to load your goals. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchGoals();
  }, []);

  const getGoalName = (goal: Goal) => {
    return (
      goal.goalName ||
      goal.name ||
      goal.title ||
      "Financial Goal"
    );
  };

  const getGoalAmount = (goal: Goal) => {
    const amount =
      goal.targetAmount ??
      goal.amount ??
      goal.target;

    if (amount === undefined || amount === null) {
      return "Amount not specified";
    }

    return `₹${Number(amount).toLocaleString("en-IN")}`;
  };

  const getGoalDuration = (goal: Goal) => {
    return goal.duration || "Duration not specified";
  };

  const getGoalDate = (goal: Goal) => {
    const date = goal.deadline || goal.date;

    if (!date) {
      return null;
    }

    const parsedDate = new Date(date);

    if (isNaN(parsedDate.getTime())) {
      return date;
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const navItems = [
    { label: "Recurring Expense", icon: FaRedo },
    { label: "Budgeting", icon: FaWallet },
    { label: "Financial Planning", icon: FaChartPie },
    { label: "Financial Report", icon: FaFileAlt },
    { label: "Add Expense", icon: FaPlusCircle },
  ];

  const handleNavigation = (label: string) => {
    if (label === "Add Expense") {
      navigate("/CreateExpense");
    } else if (label === "Budgeting") {
      navigate("/displaybudget");
    } else if (label === "Financial Planning") {
      navigate("/finplanning");
    } else if (label === "Financial Report") {
      navigate("/financialReport");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">

      {/* ================= NAVBAR ================= */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">

          {/* Logo */}
          <div className="flex items-center gap-3">
            <a
              href="/profilePage"
              className="flex items-center gap-3"
            >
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

          {/* Navigation */}
          <nav className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-wrap lg:justify-end lg:overflow-visible lg:pb-0">
            {navItems.map(({ label, icon: Icon }) => (
              <button
                key={label}
                type="button"
                onClick={() => handleNavigation(label)}
                className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition duration-200 sm:px-4 ${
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

      {/* ================= CREATE GOAL BUTTON ================= */}
      <section className="w-full px-4 pt-6 sm:px-6 sm:pt-8 lg:px-8">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 rounded-2xl border border-indigo-100 bg-white/80 px-5 py-6 shadow-md shadow-indigo-100/50 backdrop-blur-sm sm:px-8 md:flex-row lg:px-10">

          <div className="flex items-center gap-4 text-center md:text-left">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-xl text-indigo-600">
              <FaBullseye />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-800 sm:text-xl">
                Set Your Financial Goals
              </h2>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Create goals and keep track of your financial journey.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate("/createGoals")}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition duration-200 hover:-translate-y-0.5 hover:shadow-lg sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
          >
            <FaPlusCircle />
            Create Goals
          </button>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">

        {/* Hero */}
        <section className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200/60 sm:p-9 lg:p-10">

          <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full bg-white/10" />

          <div className="pointer-events-none absolute -bottom-24 right-36 h-48 w-48 rounded-full bg-violet-300/20" />

          <div className="relative z-10 max-w-2xl">
            <p className="mb-2 text-sm font-medium tracking-wide text-indigo-100">
              YOUR FINANCIAL GOALS
            </p>

            <h1 className="text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              Turn Your Plans Into Progress
            </h1>

            <p className="mt-3 max-w-lg text-sm leading-6 text-indigo-100 sm:text-base">
              Keep your financial goals organized and stay focused on
              building the future you want.
            </p>
          </div>

          <FaBullseye className="absolute bottom-5 right-6 hidden text-7xl text-white/15 sm:block lg:right-12 lg:text-8xl" />
        </section>

        {/* ================= LOADING ================= */}
        {loading && (
          <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-white bg-white/80 shadow-lg shadow-indigo-100/50">
            <div className="flex flex-col items-center gap-4">
              <FaSpinner className="animate-spin text-3xl text-indigo-600" />

              <p className="text-sm font-medium text-slate-500 sm:text-base">
                Loading your goals...
              </p>
            </div>
          </div>
        )}

        {/* ================= ERROR ================= */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-100 bg-white/90 p-8 text-center shadow-lg">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-xl text-red-500">
              !
            </div>

            <h3 className="mt-4 text-lg font-bold text-slate-800">
              Something went wrong
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* ================= EMPTY STATE ================= */}
        {!loading && !error && goals.length === 0 && (
          <div className="rounded-3xl border border-indigo-100 bg-white/90 p-8 text-center shadow-lg shadow-indigo-100/60 sm:p-12">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-100 text-3xl text-indigo-600">
              <FaBullseye />
            </div>

            <h2 className="mt-6 text-2xl font-extrabold text-slate-800">
              No Goals Yet
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500 sm:text-base">
              You haven't created any financial goals yet.
              Start by creating your first goal and work towards it.
            </p>

            <button
              type="button"
              onClick={() => navigate("/createGoals")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              <FaPlusCircle />
              Create Your First Goal
            </button>
          </div>
        )}

        {/* ================= GOALS ================= */}
        {!loading && !error && goals.length > 0 && (
          <>
            {/* Summary */}
            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

              <div className="rounded-2xl border border-indigo-100 bg-white/90 p-5 shadow-md shadow-indigo-100/50">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-lg text-indigo-600">
                    <FaBullseye />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Total Goals
                    </p>

                    <p className="mt-1 text-2xl font-extrabold text-slate-800">
                      {goals.length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-violet-100 bg-white/90 p-5 shadow-md shadow-violet-100/50">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-lg text-violet-600">
                    <FaMoneyBillWave />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Total Target
                    </p>

                    <p className="mt-1 text-2xl font-extrabold text-slate-800">
                      ₹
                      {goals
                        .reduce((total, goal) => {
                          return (
                            total +
                            Number(
                              goal.targetAmount ??
                                goal.amount ??
                                goal.target ??
                                0
                            )
                          );
                        }, 0)
                        .toLocaleString("en-IN")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-sky-100 bg-white/90 p-5 shadow-md shadow-sky-100/50 sm:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-lg text-sky-600">
                    <FaChartPie />
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Status
                    </p>

                    <p className="mt-1 text-lg font-extrabold text-slate-800">
                      Keep Going!
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Goal Cards */}
            <section className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">

              {goals.map((goal, index) => (
                <article
                  key={goal._id || index}
                  className="group relative overflow-hidden rounded-3xl border border-white bg-white/90 p-6 shadow-lg shadow-indigo-100/60 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-200/60 sm:p-7"
                >

                  {/* Decorative circle */}
                  <div className="pointer-events-none absolute -right-12 -top-12 h-32 w-32 rounded-full bg-indigo-100/70 transition duration-300 group-hover:scale-125" />

                  {/* Top */}
                  <div className="relative z-10 flex items-start justify-between gap-4">

                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-lg text-white shadow-md shadow-indigo-200">
                        <FaBullseye />
                      </div>

                      <div className="min-w-0">
                        <h3 className="break-words text-lg font-extrabold text-slate-800 sm:text-xl">
                          {getGoalName(goal)}
                        </h3>

                        {goal.category && (
                          <span className="mt-1 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-600">
                            {goal.category}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="relative z-10 mt-7 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-50 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                      Target Amount
                    </p>

                    <p className="mt-1 text-2xl font-extrabold text-indigo-700 sm:text-3xl">
                      {getGoalAmount(goal)}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="relative z-10 mt-5 space-y-3">

                    <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                      <FaCalendarAlt className="shrink-0 text-indigo-500" />

                      <div className="min-w-0">
                        <p className="text-xs text-slate-400">
                          Duration
                        </p>

                        <p className="break-words text-sm font-semibold text-slate-700">
                          {getGoalDuration(goal)}
                        </p>
                      </div>
                    </div>

                    {getGoalDate(goal) && (
                      <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3">
                        <FaCalendarAlt className="shrink-0 text-violet-500" />

                        <div className="min-w-0">
                          <p className="text-xs text-slate-400">
                            Deadline
                          </p>

                          <p className="text-sm font-semibold text-slate-700">
                            {getGoalDate(goal)}
                          </p>
                        </div>
                      </div>
                    )}

                    {goal.description && (
                      <p className="pt-1 text-sm leading-6 text-slate-500">
                        {goal.description}
                      </p>
                    )}
                  </div>

                  {/* Bottom */}
                  <div className="relative z-10 mt-6 flex items-center justify-between border-t border-slate-100 pt-5">

                    <span className="text-xs font-medium text-slate-400">
                      Financial Goal
                    </span>

                    <button
                      type="button"
                      className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-700 transition hover:bg-indigo-100"
                    >
                      View Goal
                      <FaArrowRight className="text-[10px]" />
                    </button>

                  </div>
                </article>
              ))}
            </section>
          </>
        )}

        {/* Footer */}
        <footer className="py-8 text-center text-xs text-slate-400">
          Made for a clearer view of your finances.
        </footer>

      </main>
    </div>
  );
};

export default DisplayGoals;
