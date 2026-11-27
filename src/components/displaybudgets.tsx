import { useEffect, useState } from "react";

interface Budget {
  _id: string;
  budget: number;
  duration: string;
}

const DisplayBudget = () => {
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Update states
  const [editingBudgetId, setEditingBudgetId] = useState<string | null>(null);
  const [updatedBudget, setUpdatedBudget] = useState("");
  const [updatedDuration, setUpdatedDuration] = useState("");

  // Delete states
  const [deletingBudgetId, setDeletingBudgetId] = useState<string | null>(
    null
  );

  // ---------------------------------------
  // FETCH USER BUDGETS
  // ---------------------------------------

  const fetchBudgets = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "http://localhost:8000/api/budget/displaybudgets",
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error(
          "Unable to fetch budgets. Please try again."
        );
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
  // DURATION ICON
  // ---------------------------------------

  const getDurationIcon = (duration: string) => {
    const icons: Record<string, string> = {
      weekly: "📅",
      monthly: "🗓️",
      annually: "📊",
      yearly: "📊",
      daily: "☀️",
    };

    return icons[duration?.toLowerCase()] || "💰";
  };

  // ---------------------------------------
  // DURATION LABEL
  // ---------------------------------------

  const getDurationLabel = (duration: string) => {
    if (!duration) return "Not specified";

    return (
      duration.charAt(0).toUpperCase() +
      duration.slice(1).toLowerCase()
    );
  };

  // ---------------------------------------
  // TOTAL BUDGET
  // ---------------------------------------

  const totalBudget = budgets.reduce(
    (total, budget) =>
      total + (Number(budget.budget) || 0),
    0
  );

  // ---------------------------------------
  // DELETE BUDGET
  // ---------------------------------------

  const deleteBudget = async (budgetId: string) => {
    try {
      setDeletingBudgetId(budgetId);

      const response = await fetch(
        "http://localhost:8000/api/budget/deletebudget",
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

      console.log(data);

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to delete budget."
        );
      }

      // Remove deleted budget from UI immediately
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

  const startUpdate = (budget: Budget) => {
    setEditingBudgetId(budget._id);
    setUpdatedBudget(String(budget.budget));
    setUpdatedDuration(budget.duration);
  };

  // ---------------------------------------
  // CANCEL UPDATE
  // ---------------------------------------

  const cancelUpdate = () => {
    setEditingBudgetId(null);
    setUpdatedBudget("");
    setUpdatedDuration("");
  };

  // ---------------------------------------
  // UPDATE BUDGET
  // ---------------------------------------

  const updateBudget = async (budgetId: string) => {
    try {
      if (!updatedBudget || !updatedDuration) {
        return;
      }

      const response = await fetch(
        "http://localhost:8000/api/budget/updatebudget",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({
            budgetId: budgetId,
            budget: Number(updatedBudget),
            duration: updatedDuration,
          }),
        }
      );

      const data = await response.json();

      console.log(data);

      if (!response.ok) {
        throw new Error(
          data.message || "Unable to update budget."
        );
      }

      // Update card immediately without refetching
      setBudgets((previousBudgets) =>
        previousBudgets.map((budget) =>
          budget._id === budgetId
            ? {
                ...budget,
                budget: Number(updatedBudget),
                duration: updatedDuration,
              }
            : budget
        )
      );

      cancelUpdate();

    } catch (error) {
      console.error("Update budget error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Unable to update budget."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">

      {/* ==========================================
          NAVBAR
      ========================================== */}

      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">

        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

          {/* Brand */}

          <a
            href="/"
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

          {/* Navigation */}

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

              <span className="hidden sm:inline">
                Back
              </span>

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

              <span className="hidden sm:inline">
                Home
              </span>

            </a>

          </div>

        </div>

      </nav>

      {/* ==========================================
          MAIN
      ========================================== */}

      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">

        {/* Background decorations */}

        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto max-w-7xl">

          {/* ======================================
              PAGE HEADING
          ====================================== */}

          <section className="mb-10 text-center">

            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm sm:text-sm">

              <span className="h-2 w-2 rounded-full bg-emerald-400" />

              Your budget overview

            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">

              Plan your money,

              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                shape your future.
              </span>

            </h1>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg">

              Keep your spending goals organized, understand your budget,
              and stay one step ahead of your financial journey.

            </p>

          </section>

          {/* ======================================
              SUMMARY CARDS
          ====================================== */}

          {!loading && !error && (
            <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2">

              {/* Total budgets */}

              <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm font-semibold text-slate-500">
                      Total budgets
                    </p>

                    <h2 className="mt-2 text-3xl font-black text-indigo-700">
                      {budgets.length}
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      Your saved budget plans
                    </p>

                  </div>

                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">
                    🎯
                  </div>

                </div>

              </div>

              {/* Total budget */}

              <div className="rounded-2xl border border-white bg-white/80 p-5 shadow-sm backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-md sm:p-6">

                <div className="flex items-center justify-between">

                  <div>

                    <p className="text-sm font-semibold text-slate-500">
                      Total budget amount
                    </p>

                    <h2 className="mt-2 break-words text-2xl font-black text-violet-700 sm:text-3xl">
                      ₹{formatAmount(totalBudget)}
                    </h2>

                    <p className="mt-1 text-xs text-slate-400">
                      Across your saved budgets
                    </p>

                  </div>

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-50 text-2xl">
                    💰
                  </div>

                </div>

              </div>

            </section>
          )}

          {/* ======================================
              SECTION HEADER
          ====================================== */}

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">

            <div>

              <h2 className="text-xl font-extrabold text-slate-900 sm:text-2xl">
                Your budgets
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Your personal financial limits and plans
              </p>

            </div>

            <button
              type="button"
              onClick={fetchBudgets}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-white px-4 py-2.5 text-sm font-bold text-indigo-600 shadow-sm transition hover:bg-indigo-50 disabled:cursor-not-allowed disabled:opacity-50"
            >

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className={`h-4 w-4 ${
                  loading ? "animate-spin" : ""
                }`}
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

          {/* ======================================
              LOADING
          ====================================== */}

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

          {/* ======================================
              ERROR
          ====================================== */}

          {!loading && error && (
            <div className="rounded-3xl border border-red-100 bg-white px-6 py-12 text-center shadow-sm">

              <div className="text-5xl">
                ⚠️
              </div>

              <h3 className="mt-4 text-xl font-extrabold text-slate-800">
                Something went wrong
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                {error}
              </p>

              <button
                type="button"
                onClick={fetchBudgets}
                className="mt-6 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Try again
              </button>

            </div>
          )}

          {/* ======================================
              EMPTY
          ====================================== */}

          {!loading && !error && budgets.length === 0 && (
            <div className="rounded-3xl border border-white bg-white/80 px-6 py-14 text-center shadow-sm backdrop-blur-sm">

              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-indigo-50 text-4xl">
                🎯
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-slate-800">
                No budgets yet!
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                Your financial planning starts here. Create your first
                budget and take control of your spending.
              </p>

              <a
                href="/createBudget"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition hover:-translate-y-0.5"
              >
                <span>+</span>
                Create your first budget
              </a>

            </div>
          )}

          {/* ======================================
              BUDGET CARDS
          ====================================== */}

        {/* ======================================
    BUDGET CARDS
====================================== */}

{!loading && !error && budgets.length > 0 && (
  <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:gap-7">

    {budgets.map((budget) => (

      <article
        key={budget._id}
        className="group relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white shadow-[0_12px_40px_-20px_rgba(49,46,129,0.35)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_25px_55px_-20px_rgba(79,70,229,0.35)]"
      >

        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-gradient-to-br from-indigo-100 via-violet-100 to-purple-100 opacity-80 transition-transform duration-500 group-hover:scale-125" />

        <div className="pointer-events-none absolute -bottom-20 -left-16 h-36 w-36 rounded-full bg-indigo-50 opacity-70" />

        {/* ==================================
            NORMAL CARD VIEW
        ================================== */}

        {editingBudgetId !== budget._id && (
          <div className="relative p-5 sm:p-6 lg:p-7">

            {/* TOP SECTION */}
            <div className="flex items-start justify-between gap-4">

              {/* Category icon + category */}
              <div className="flex min-w-0 items-center gap-3">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 text-xl shadow-lg shadow-indigo-200 sm:h-14 sm:w-14 sm:text-2xl">
                  {getDurationIcon(budget.duration)}
                </div>

                <div className="min-w-0">

                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-indigo-500 sm:text-xs">
                    Category
                  </p>

                  <h3 className="mt-1 truncate text-lg font-black text-slate-800 sm:text-xl">
                    {budget.category}
                  </h3>

                </div>

              </div>

              {/* Budget badge */}
              <span className="shrink-0 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide text-indigo-600 sm:px-3.5 sm:text-xs">
                Budget
              </span>

            </div>

            {/* AMOUNT */}
            <div className="mt-7 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-5 text-white shadow-lg shadow-indigo-200/50 sm:mt-8 sm:p-6">

              <div className="flex items-center justify-between gap-3">

                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-indigo-100 sm:text-xs">
                    Budget Amount
                  </p>

                  <h2 className="mt-2 break-words text-3xl font-black tracking-tight sm:text-4xl">
                    ₹{formatAmount(budget.budget)}
                  </h2>
                </div>

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-xl backdrop-blur-sm sm:h-12 sm:w-12">
                  💰
                </div>

              </div>

            </div>

            {/* DETAILS */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4">

              {/* Category */}
              <div className="rounded-2xl border border-indigo-100 bg-indigo-50/70 p-3.5 sm:p-4">

                <div className="flex items-center gap-2">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm shadow-sm">
                    🏷️
                  </div>

                  <div className="min-w-0">

                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                      Category
                    </p>

                    <p className="mt-1 truncate text-sm font-extrabold text-slate-700 sm:text-base">
                      {budget.category}
                    </p>

                  </div>

                </div>

              </div>

              {/* Period */}
              <div className="rounded-2xl border border-violet-100 bg-violet-50/70 p-3.5 sm:p-4">

                <div className="flex items-center gap-2">

                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-sm shadow-sm">
                    📅
                  </div>

                  <div className="min-w-0">

                    <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400 sm:text-[10px]">
                      Period
                    </p>

                    <p className="mt-1 truncate text-sm font-extrabold text-slate-700 sm:text-base">
                      {getDurationLabel(budget.duration)}
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* ACTION BUTTONS */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">

              {/* UPDATE */}
              <button
                type="button"
                onClick={() => startUpdate(budget)}
                className="group/btn inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-3 text-xs font-bold text-indigo-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-indigo-100 hover:shadow-md sm:rounded-2xl sm:py-3.5 sm:text-sm"
              >

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-4 w-4 transition-transform group-hover/btn:rotate-[-8deg] sm:h-5 sm:w-5"
                >
                  <path
                    d="M12 20h9"
                    strokeLinecap="round"
                  />

                  <path
                    d="M16.5 3.5a2.121 2.121 0 0 1 3 3L8 18l-4 1 1-4L16.5 3.5z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>

                Update

              </button>

              {/* DELETE */}
              <button
                type="button"
                onClick={() => deleteBudget(budget._id)}
                disabled={deletingBudgetId === budget._id}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-xs font-bold text-red-600 transition-all duration-200 hover:-translate-y-0.5 hover:bg-red-100 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 sm:rounded-2xl sm:py-3.5 sm:text-sm"
              >

                {deletingBudgetId === budget._id ? (
                  <>
                    <svg
                      className="h-4 w-4 animate-spin sm:h-5 sm:w-5"
                      viewBox="0 0 24 24"
                      fill="none"
                    >
                      <circle
                        cx="12"
                        cy="12"
                        r="9"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="opacity-30"
                      />

                      <path
                        d="M21 12a9 9 0 0 1-9 9"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                    </svg>

                    Deleting...
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-4 w-4 sm:h-5 sm:w-5"
                    >
                      <path
                        d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>

                    Delete
                  </>
                )}

              </button>

            </div>

            {/* FOOTER MESSAGE */}
            <div className="mt-5 flex items-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-50 to-violet-50 px-3 py-3 sm:px-4">

              <span className="shrink-0 text-sm sm:text-base">
                ✨
              </span>

              <p className="text-[10px] font-semibold leading-4 text-indigo-700 sm:text-xs sm:leading-5">
                Smart planning today creates financial freedom tomorrow.
              </p>

            </div>

          </div>
        )}

        {/* ==================================
            UPDATE FORM
        ================================== */}

        {editingBudgetId === budget._id && (
          <div className="relative p-5 sm:p-6 lg:p-7">

            <div className="mb-6">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
                ✏️
              </div>

              <h3 className="mt-5 text-2xl font-black text-slate-800">
                Update Budget
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Update your budget amount and duration.
              </p>

            </div>

            {/* Budget */}
            <div>

              <label
                htmlFor={`budget-${budget._id}`}
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Budget Amount
              </label>

              <input
                id={`budget-${budget._id}`}
                type="number"
                min="0"
                value={updatedBudget}
                onChange={(e) => setUpdatedBudget(e.target.value)}
                placeholder="Enter budget amount"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
              />

            </div>

            {/* Duration */}
            <div className="mt-5">

              <label
                htmlFor={`duration-${budget._id}`}
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Duration
              </label>

              <select
                id={`duration-${budget._id}`}
                value={updatedDuration}
                onChange={(e) => setUpdatedDuration(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white focus:ring-4 focus:ring-indigo-100 sm:text-base"
              >

                <option value="">
                  Select duration
                </option>

                <option value="weekly">
                  Weekly
                </option>

                <option value="monthly">
                  Monthly
                </option>

                <option value="annually">
                  Annually
                </option>

              </select>

            </div>

            {/* Buttons */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:gap-4">

              <button
                type="button"
                onClick={() => updateBudget(budget._id)}
                className="rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-3 text-xs font-bold text-white shadow-md shadow-indigo-200 transition hover:-translate-y-0.5 hover:shadow-lg sm:rounded-2xl sm:py-3.5 sm:text-sm"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={cancelUpdate}
                className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-slate-600 transition hover:bg-slate-100 sm:rounded-2xl sm:py-3.5 sm:text-sm"
              >
                Cancel
              </button>

            </div>

          </div>
        )}

      </article>

    ))}

  </section>
)}

          {/* ======================================
              FOOTER
          ====================================== */}

          <footer className="mx-auto mt-14 max-w-6xl border-t border-indigo-100/80 pt-6 text-center text-xs text-slate-400">

            © {new Date().getFullYear()} Finansio. Make every rupee count.

          </footer>

        </div>

      </main>

    </div>
  );
};

export default DisplayBudget;