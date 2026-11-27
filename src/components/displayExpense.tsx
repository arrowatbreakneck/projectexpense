
import { useEffect, useState } from "react";

const DisplayExpense = () => {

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

  // Fetch user expenses
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:8000/api/exp/displayingExpense",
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

  // Format date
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

  // Format amount
  const formatAmount = (amount:number) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  // Category icons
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
  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">

      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand */}
          <a href="/" className="flex items-center gap-3">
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

          {/* Navigation Buttons */}
          <div className="flex items-center gap-2">

            {/* Back */}
            <button
              type="button"
              onClick={() => window.history.back()}
              aria-label="Go back"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-violet-400/50 hover:bg-violet-500/20 hover:text-white sm:px-4"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5 transition-transform group-hover:-translate-x-1"
              >
                <path
                  d="M19 12H5m7 7-7-7 7-7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="hidden sm:inline">Back</span>
            </button>

            {/* Home */}
            <a
              href="/profilePage"
              aria-label="Go to home page"
              className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white sm:px-4"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5 transition-transform group-hover:-translate-y-0.5"
              >
                <path
                  d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7h-6v7H4a1 1 0 0 1-1-1z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="hidden sm:inline">Home</span>
            </a>

          </div>
        </div>
      </nav>

      {/* Main Section */}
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
                    💰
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
                  className="group relative overflow-hidden rounded-2xl border border-white bg-white p-5 shadow-[0_10px_35px_-18px_rgba(49,46,129,0.25)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_45px_-18px_rgba(79,70,229,0.28)] sm:p-6"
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
                        <p className="mt-1 text-xs font-medium text-slate-400">
                          Expense record
                        </p>
                      </div>

                    </div>

                    <span className="relative shrink-0 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-600">
                      Expense
                    </span>

                  </div>

                  {/* Amount */}
                  <div className="relative mt-7 border-b border-dashed border-slate-200 pb-5">

                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Amount spent
                    </p>

                    <h2 className="mt-2 break-words text-3xl font-black tracking-tight text-indigo-700">
                      ₹{formatAmount(expense.amount)}
                    </h2>

                  </div>

                  {/* Date */}
                  <div className="relative mt-5 flex items-center justify-between gap-2">

                    <div className="flex items-center gap-2 text-slate-500">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          className="h-5 w-5"
                        >
                          <rect x="3" y="5" width="18" height="16" rx="2" />
                          <path d="M16 3v4M8 3v4M3 10h18" strokeLinecap="round" />
                        </svg>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                          Transaction date
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-700">
                          {formatDate(expense.date)}
                        </p>
                      </div>
                    </div>

                    <div className="text-indigo-400 transition-transform group-hover:translate-x-1">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        className="h-5 w-5"
                      >
                        <path
                          d="M5 12h14m-7-7 7 7-7 7"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>

                  </div>

                  {/* Card Bottom */}
                  <div className="relative mt-5 flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-50 to-violet-50 px-3 py-3">
                    <span className="text-sm">✨</span>
                    <p className="text-xs font-semibold text-indigo-700">
                      Every rupee counts towards your future.
                    </p>
                  </div>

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
