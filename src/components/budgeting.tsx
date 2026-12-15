import { useMemo, useState } from "react";
import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

const DEFAULT_CATEGORIES = [
  "Food",
  "Travel",
  "Entertainment",
  "Grocery",
  "Utilities",
  "Shopping",
  "Healthcare",
  "Education",
  "Other",
];

type Budget = {
  id: number;
  category: string;
  amount: string;
  period: string;
};

type BudgetFormValues = {
  budgets: Budget[];
  customCategory: string;
};

const CreateBudget = () => {
  const [customCategories, setCustomCategories] = useState<string[]>([]);
  const [showCustomCategory, setShowCustomCategory] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const navigate = useNavigate();

  const categories = [...DEFAULT_CATEGORIES, ...customCategories];

  const formik = useFormik<BudgetFormValues>({
    initialValues: {
      budgets: [
        { id: 1, category: "Food", amount: "", period: "Monthly" },
      ],
      customCategory: "",
    },
    onSubmit: async (values) => {
      setMessage(null);
      const budgets = values.budgets;

      const invalidBudget = budgets.some(
        (budget) =>
          !budget.category ||
          !budget.amount ||
          !Number.isFinite(Number(budget.amount)) ||
          Number(budget.amount) <= 0
      );

      if (invalidBudget) {
        console.log("error");
        return;
      }

      // Prevent duplicate categories for the same budget period.
      const uniqueKeys = budgets.map(
        (budget) => `${budget.category.toLowerCase()}-${budget.period}`
      );

      if (new Set(uniqueKeys).size !== uniqueKeys.length) {
        console.log("error");
        return;
      }

      const token = localStorage.getItem("token");

      if (!token) {
        console.log("token error");
        return;
      }

      const payload = {
        budgets: budgets.map(({ category, amount, period }) => ({
          category,
          amount: Number(amount),
          period,
        })),
      };

   try {
  setIsSaving(true);

  const response = await fetch(
    "https://backend-projectexpense.onrender.com/api/budget/createNewbudget",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    console.error("Backend error:", response.status, data);
    setMessage(data.message || "Failed to save budgets");
    return;
  }

  console.log("Success:", data);
 
  formik.resetForm();
  setMessage("success");
  setTimeout(()=>{
   setMessage(null);
 },5000);
} catch (error) {
  console.error("Request failed:", error);
  setMessage("Unable to connect to the server");
} finally {
  setIsSaving(false);
}
    },
  });

  const budgets = formik.values.budgets;

  const totalBudget = useMemo(
    () =>
      budgets.reduce(
        (total, budget) => total + (Number(budget.amount) || 0),
        0
      ),
    [budgets]
  );

  const updateBudget = (
    id: number,
    field: "category" | "amount" | "period",
    value: string
  ) => {
    formik.setFieldValue(
      "budgets",
      formik.values.budgets.map((budget) =>
        budget.id === id ? { ...budget, [field]: value } : budget
      )
    );
  };

  const addBudget = () => {
    formik.setFieldValue("budgets", [
      ...formik.values.budgets,
      {
        id: Date.now() + Math.random(),
        category: "",
        amount: "",
        period: "Monthly",
      },
    ]);
   
  };

  const removeBudget = (id: number) => {
    formik.setFieldValue(
      "budgets",
      formik.values.budgets.filter((budget) => budget.id !== id)
    );
   
  };

  const addCustomCategory = () => {
    const category = formik.values.customCategory.trim();

    if (!category) {
      console.log("error");
      return;
    }

    const exists = categories.some(
      (item) => item.toLowerCase() === category.toLowerCase()
    );

    if (exists) {
      console.log("error");
      return;
    }

    setCustomCategories((prev) => [...prev, category]);

    // Assign the new category to the most recently added budget.
    const lastBudget = formik.values.budgets[formik.values.budgets.length - 1];

    if (lastBudget) {
      updateBudget(lastBudget.id, "category", category);
    }

    formik.setFieldValue("customCategory", "");
    setShowCustomCategory(false);
   
  };

  return (
   <div className="min-h-screen bg-[#f5f6ff] text-slate-800">
  {/* Navbar */}
  <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
    <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

      {/* App Name - LEFT */}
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

      {/* Back + Home - RIGHT */}
      <div className="flex items-center gap-2 sm:gap-3">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate("/displaybudget")}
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

        {/* Home Button */}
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
            className="h-5 w-5"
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
      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
        {/* Background decoration */}
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto grid w-full max-w-6xl items-start gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          {/* Left section */}
          <section className="mx-auto w-full max-w-xl text-center lg:sticky lg:top-28 lg:mx-0 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-indigo-600 shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Plan your finances
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Give every rupee
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                a purpose.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-500 sm:text-lg lg:mx-0">
              Create category-wise budgets, set spending limits,
              and build healthier money habits one month at a time.
            </p>

            {/* Summary card */}
            <div className="mt-8 rounded-3xl bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-6 text-left text-white shadow-xl shadow-indigo-600/20 sm:p-8">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-indigo-100">
                    TOTAL PLANNED BUDGET
                  </p>
                  <p className="mt-3 break-words text-3xl font-black tracking-tight sm:text-4xl">
                    ₹
                    {totalBudget.toLocaleString("en-IN", {
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-6 w-6"
                  >
                    <rect x="3" y="5" width="18" height="15" rx="3" />
                    <path d="M3 10h18M7 15h3" strokeLinecap="round" />
                  </svg>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-5">
                <span className="text-sm text-indigo-100">
                  Budget categories
                </span>
                <span className="rounded-full bg-white/15 px-3 py-1 text-sm font-bold">
                  {budgets.length}
                </span>
              </div>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/20">
                <div
                  className="h-full rounded-full bg-emerald-300 transition-all duration-300"
                  style={{
                    width: `${Math.min(budgets.length * 15, 100)}%`,
                  }}
                />
              </div>

              <p className="mt-3 text-xs text-indigo-100">
                Your plan, your priorities. Start small and stay consistent.
              </p>
            </div>

            {/* Feature cards */}
            <div className="mt-6 grid grid-cols-1 gap-3 text-left sm:grid-cols-3 lg:grid-cols-1">
              {[
                {
                  icon: "◈",
                  title: "Category-wise control",
                  description: "Give each expense type its own limit.",
                  color: "bg-indigo-50 text-indigo-600",
                },
                {
                  icon: "↗",
                  title: "Spend mindfully",
                  description: "Plan ahead instead of guessing.",
                  color: "bg-violet-50 text-violet-600",
                },
                {
                  icon: "✓",
                  title: "Build better habits",
                  description: "Keep your financial goals on track.",
                  color: "bg-emerald-50 text-emerald-600",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-xl font-bold ${item.color}`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Budget form */}
          <section className="mx-auto w-full max-w-2xl">
            <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_80px_-24px_rgba(49,46,129,0.22)]">
              {/* Card header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-5 py-7 text-white sm:px-8 sm:py-9">
                <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/20" />
                <div className="pointer-events-none absolute -bottom-20 right-20 h-36 w-36 rounded-full bg-white/15" />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-indigo-100">
                      YOUR FINANCES
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      Create budget
                    </h2>
                    <p className="mt-2 text-sm text-indigo-100 sm:text-base">
                      Decide how much you want to spend.
                    </p>
                  </div>
<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 sm:h-14 sm:w-14">
  <span className="text-2xl font-bold text-white sm:text-3xl">
    ₹
  </span>
</div>
                  
                </div>
              </div>

              <form onSubmit={formik.handleSubmit}
                className="space-y-5 p-5 sm:space-y-6 sm:p-8"
              >
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-800">
                      Your budgets
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Add a spending limit for each category.
                    </p>
                  </div>

                  <span className="self-start rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-bold text-indigo-600 sm:self-auto">
                    {budgets.length}{" "}
                    {budgets.length === 1 ? "budget" : "budgets"}
                  </span>
                </div>

                {/* Dynamic budget rows */}
                <div className="space-y-4">
                  {budgets.map((budget, index) => (
                    <div
                      key={budget.id}
                      className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 transition hover:border-indigo-200 sm:p-5"
                    >
                      <div className="mb-4 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-100 text-sm font-extrabold text-indigo-600">
                            {String(index + 1).padStart(2, "0")}
                          </div>
                          <span className="text-sm font-bold text-slate-700">
                            Budget category
                          </span>
                        </div>

                        {budgets.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeBudget(budget.id)}
                            aria-label={`Remove budget ${index + 1}`}
                            className="rounded-lg px-3 py-2 text-xs font-bold text-rose-500 transition hover:bg-rose-50"
                          >
                            Remove
                          </button>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="min-w-0">
                          <label
                            htmlFor={`category-${budget.id}`}
                            className="mb-2 block text-sm font-bold text-slate-700"
                          >
                            Category
                          </label>
                          <select
                            id={`category-${budget.id}`}
                            name={`budgets[${index}].category`}
                            value={formik.values.budgets[index].category}
                            onChange={formik.handleChange}
                            required
                            className="w-full min-w-0 rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                          >
                            <option value="">Choose category</option>
                            {categories.map((category) => (
                              <option key={category} value={category}>
                                {category}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="min-w-0">
                          <label
                            htmlFor={`amount-${budget.id}`}
                            className="mb-2 block text-sm font-bold text-slate-700"
                          >
                            Budget amount
                          </label>
                          <div className="flex min-w-0 items-center overflow-hidden rounded-xl border border-slate-200 bg-white transition focus-within:border-indigo-500 focus-within:ring-4 focus-within:ring-indigo-500/10">
                            <span className="pl-3 text-lg font-bold text-indigo-600">
                              ₹
                            </span>
                            <input
                              id={`amount-${budget.id}`}
                              type="number"
                              min="0.01"
                              step="0.01"
                              name={`budgets[${index}].amount`}
                              value={formik.values.budgets[index].amount}
                              onChange={formik.handleChange}
                              placeholder="e.g. 5000"
                              required
                              className="w-full min-w-0 bg-transparent px-3 py-3.5 text-sm font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                            />
                          </div>
                        </div>

                        <div className="min-w-0 sm:col-span-2">
                          <label
                            htmlFor={`period-${budget.id}`}
                            className="mb-2 block text-sm font-bold text-slate-700"
                          >
                            Budget period
                          </label>
                          <select
                            id={`period-${budget.id}`}
                            name={`budgets[${index}].period`}
                            value={formik.values.budgets[index].period}
                            onChange={formik.handleChange}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                          >
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                            <option value="Yearly">Yearly</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Add budget */}
                <button
                  type="button"
                  onClick={addBudget}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-indigo-200 bg-indigo-50/50 px-4 py-3.5 text-sm font-bold text-indigo-700 transition hover:border-indigo-400 hover:bg-indigo-50 active:scale-[0.99]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-5 w-5"
                  >
                    <path
                      d="M12 5v14M5 12h14"
                      strokeLinecap="round"
                    />
                  </svg>
                  Add Budget
                </button>

                {/* Custom category */}
                <div className="rounded-2xl border border-slate-100 bg-white p-4">
                  {!showCustomCategory ? (
                    <button
                      type="button"
                      onClick={() => setShowCustomCategory(true)}
                      className="text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                    >
                      + Create your own category
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <label
                        htmlFor="customCategory"
                        className="block text-sm font-bold text-slate-700"
                      >
                        New category name
                      </label>
                      <input
                        id="customCategory"
                        type="text"
                        maxLength={50}
                        name="customCategory"
                        value={formik.values.customCategory}
                        onChange={formik.handleChange}
                        placeholder="e.g. Gym, Pets, Subscriptions"
                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={addCustomCategory}
                          className="rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-indigo-700"
                        >
                          Add category
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setShowCustomCategory(false);
                            formik.setFieldValue("customCategory", "");
                          }}
                          className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-500 transition hover:bg-slate-100"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Live total */}
                <div className="flex items-center justify-between gap-3 rounded-2xl bg-slate-900 px-4 py-4 text-white sm:px-5">
                  <div>
                    <p className="text-sm font-medium text-slate-300">
                      Total planned amount
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Across all entered budgets
                    </p>
                  </div>
                  <p className="shrink-0 text-xl font-extrabold sm:text-2xl">
                    ₹
                    {totalBudget.toLocaleString("en-IN", {
                      maximumFractionDigits: 2,
                    })}
                  </p>
                </div>

                {/* Success / error feedback */}
                {message && (
                  <div
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border px-4 py-3 text-sm font-medium ${
                      message === "success"
                        ? "border-emerald-200 bg-emerald-50 text-emerald-700"
                        : "border-rose-200 bg-rose-50 text-rose-700"
                    }`}
                  >
                    {message}
                  </div>
                )}

                {/* Done button */}
                <button
                  type="submit"
                  disabled={isSaving}
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-200 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {isSaving ? (
                    <>
                      <svg
                        className="h-5 w-5 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="9"
                          stroke="currentColor"
                          strokeWidth="3"
                          opacity=".25"
                        />
                        <path
                          d="M21 12a9 9 0 0 0-9-9"
                          stroke="currentColor"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                      </svg>
                      Saving budgets...
                    </>
                  ) : (
                    <>
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="h-5 w-5"
                      >
                        <path
                          d="m5 12 4 4L19 6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      Done — Save Budgets
                    </>
                  )}
                </button>

                <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-4 w-4 shrink-0 text-emerald-500"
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
                  Your financial goals, organized in one place.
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

export default CreateBudget;