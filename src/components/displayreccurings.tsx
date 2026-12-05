
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaHome,
  FaRedo,
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaHourglassHalf,
  FaCheckCircle,
  FaPlus,
  FaSyncAlt,
  FaClock,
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

const DisplayReccuringExpense = () => {
  const navigate = useNavigate();

  const [recurringExpenses, setRecurringExpenses] = useState<
    RecurringExpense[]
  >([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecurringExpenses = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        const response = await fetch(
          "http://localhost:8000/api/recc/getReccings",
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Unable to fetch recurring expenses."
          );
        }

        // Supports either an array or an object containing the array.
        const expenses = Array.isArray(data)
          ? data
          : data.recurringExpenses ||
            data.reccuringExpenses ||
            data.recurringExpense ||
            [];

        setRecurringExpenses(expenses);
      } catch (err) {
        console.error("Error fetching recurring expenses:", err);
        setError(
          err instanceof Error
            ? err.message
            : "Something went wrong while fetching expenses."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecurringExpenses();
  }, []);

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

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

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

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-violet-100 text-slate-800">
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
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

          {/* Home Button */}
          <button
            type="button"
            onClick={() => navigate("/profilePage")}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-indigo-400/50 hover:bg-indigo-500/20"
          >
            <FaHome />
            <span>Home</span>
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-4 py-7 sm:px-6 sm:py-10 lg:px-8">
        {/* Page Heading */}
        <section className="mb-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-indigo-100 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-indigo-700">
              <FaRedo />
              EMI Management
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl lg:text-4xl">
              Recurring Expenses
            </h1>

            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-500 sm:text-base">
              Keep track of your recurring EMIs, payment schedules, and
              upcoming dues in one place.
            </p>
          </div>
        </section>

        {/* Create New Recurring Expense */}
        <section className="mb-9">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-xl shadow-indigo-200/60 sm:flex sm:items-center sm:justify-between sm:p-8">
            <div className="pointer-events-none absolute -right-10 -top-16 h-48 w-48 rounded-full bg-white/10" />
            <div className="pointer-events-none absolute -bottom-20 right-40 h-40 w-40 rounded-full bg-violet-300/20" />

            <div className="relative z-10 mb-5 sm:mb-0">
              <p className="text-xs font-bold uppercase tracking-widest text-indigo-200">
                Stay financially organized
              </p>
              <h2 className="mt-2 text-xl font-extrabold sm:text-2xl">
                Manage your EMI schedules
              </h2>
              <p className="mt-2 max-w-lg text-sm leading-6 text-indigo-100">
                Add a new recurring payment and keep your financial
                commitments organized.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate("/reccExp")}
              className="relative z-10 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3.5 text-sm font-bold text-indigo-700 shadow-lg transition duration-200 hover:-translate-y-1 hover:bg-indigo-50 hover:shadow-xl sm:w-auto"
            >
              <FaPlus />
              Create New Recurring Expense
            </button>
          </div>
        </section>

        {/* Summary */}
        {!loading && !error && recurringExpenses.length > 0 && (
          <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-indigo-100 bg-white/90 p-5 shadow-md shadow-indigo-100/50">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">
                  Total Schedules
                </p>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                  <FaRedo />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-800">
                {recurringExpenses.length}
              </p>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-white/90 p-5 shadow-md shadow-emerald-100/50">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">
                  Active Schedules
                </p>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                  <FaSyncAlt />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-800">
                {
                  recurringExpenses.filter(
                    (expense) => getStatus(expense) === "Active"
                  ).length
                }
              </p>
            </div>

            <div className="rounded-2xl border border-violet-100 bg-white/90 p-5 shadow-md shadow-violet-100/50">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-slate-500">
                  Remaining Payments
                </p>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                  <FaHourglassHalf />
                </div>
              </div>
              <p className="mt-3 text-3xl font-extrabold text-slate-800">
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
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-3xl border border-white bg-white/80 shadow-lg">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
            <p className="mt-4 font-semibold text-slate-600">
              Loading your recurring expenses...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="rounded-3xl border border-red-200 bg-white p-8 text-center shadow-lg">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-2xl text-red-500">
              !
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-800">
              Unable to load recurring expenses
            </h3>
            <p className="mt-2 text-sm text-red-500">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && recurringExpenses.length === 0 && (
          <div className="rounded-3xl border border-indigo-100 bg-white/80 px-5 py-14 text-center shadow-lg sm:px-10">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-indigo-100 to-violet-100 text-3xl text-indigo-600">
              <FaRedo />
            </div>
            <h3 className="mt-6 text-xl font-extrabold text-slate-800">
              No recurring expenses yet!
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
              Your EMI schedules will appear here once you create your first
              recurring expense.
            </p>
            <button
              onClick={() => navigate("/reccExp")}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 font-semibold text-white shadow-md transition hover:-translate-y-1 hover:shadow-lg"
            >
              <FaPlus />
              Create Your First EMI
            </button>
          </div>
        )}

        {/* Recurring Expense Cards */}
        {!loading && !error && recurringExpenses.length > 0 && (
          <section>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-extrabold text-slate-800 sm:text-2xl">
                  Your EMI Schedules
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  View your payment details and progress.
                </p>
              </div>

              <span className="rounded-full bg-indigo-100 px-4 py-2 text-xs font-bold text-indigo-700">
                {recurringExpenses.length}{" "}
                {recurringExpenses.length === 1 ? "Schedule" : "Schedules"}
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
                    {/* Card Header */}
                    <div className="relative overflow-hidden bg-gradient-to-r from-indigo-600 to-violet-600 p-5 text-white">
                      <div className="pointer-events-none absolute -right-8 -top-10 h-32 w-32 rounded-full bg-white/10" />

                      <div className="relative z-10 flex items-start justify-between gap-3">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-200">
                            EMI Amount
                          </p>
                          <h3 className="mt-2 text-2xl font-extrabold sm:text-3xl">
                            {formatAmount(expense.amount)}
                          </h3>
                          <p className="mt-1 text-xs text-indigo-100">
                            {formatInterval(expense.EmiIntrivals)} payment
                          </p>
                        </div>

                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-xl shadow-inner">
                          <FaCreditCard />
                        </div>
                      </div>

                      <div className="relative z-10 mt-5 flex items-center justify-between">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${
                            status === "Active"
                              ? "bg-emerald-400/20 text-emerald-100"
                              : "bg-white/20 text-white"
                          }`}
                        >
                          {status === "Active" ? (
                            <FaSyncAlt />
                          ) : (
                            <FaCheckCircle />
                          )}
                          {status}
                        </span>

                        <span className="text-xs font-medium text-indigo-100">
                          EMI Schedule
                        </span>
                      </div>
                    </div>

                    {/* Card Details */}
                    <div className="p-5 sm:p-6">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-2xl bg-indigo-50 p-3.5">
                          <div className="mb-2 flex items-center gap-2 text-indigo-500">
                            <FaCreditCard className="text-sm" />
                            <span className="text-[11px] font-bold uppercase tracking-wide">
                              Total Payments
                            </span>
                          </div>
                          <p className="text-xl font-extrabold text-slate-800">
                            {expense.numberofPayments}
                          </p>
                        </div>

                        <div className="rounded-2xl bg-violet-50 p-3.5">
                          <div className="mb-2 flex items-center gap-2 text-violet-500">
                            <FaHourglassHalf className="text-sm" />
                            <span className="text-[11px] font-bold uppercase tracking-wide">
                              Remaining
                            </span>
                          </div>
                          <p className="text-xl font-extrabold text-slate-800">
                            {expense.remainingPayments}
                          </p>
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="mt-5">
                        <div className="mb-2 flex items-center justify-between">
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
                          {expense.numberofPayments -
                            expense.remainingPayments}{" "}
                          of {expense.numberofPayments} payments completed
                        </p>
                      </div>

                      {/* Dates */}
                      <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                              <FaCalendarAlt />
                            </div>
                            <span className="text-xs font-medium text-slate-500">
                              First EMI Date
                            </span>
                          </div>
                          <span className="text-right text-xs font-bold text-slate-700">
                            {formatDate(expense.dateofEmi)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                              <FaClock />
                            </div>
                            <span className="text-xs font-medium text-slate-500">
                              Next Due Date
                            </span>
                          </div>
                          <span className="text-right text-xs font-bold text-slate-700">
                            {formatDate(expense.nextDueDate)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                              <FaRedo />
                            </div>
                            <span className="text-xs font-medium text-slate-500">
                              EMI Interval
                            </span>
                          </div>
                          <span className="text-right text-xs font-bold capitalize text-slate-700">
                            {formatInterval(expense.EmiIntrivals)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Footer */}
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
    </div>
  );
};

export default DisplayReccuringExpense;
