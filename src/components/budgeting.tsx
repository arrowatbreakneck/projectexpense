import { useMemo, useState,useEffect } from "react";

import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";
import {
  FaRedo,
  FaChartPie,
  FaWallet,
 
 FaPlusCircle ,
  FaReceipt,
 
} from "react-icons/fa";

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
  const [notify,setnotify]=useState(false);
  const navigate = useNavigate();

  const categories = [...DEFAULT_CATEGORIES, ...customCategories];

 useEffect(() => {
    if (!notify) return;

    const timer = window.setTimeout(() => {
      setnotify(false);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notify]);


  const formik = useFormik<BudgetFormValues>({
    initialValues: {
      budgets: [
        { id: 1, category: "Food", amount: "", period: "Monthly" },
      ],
      customCategory: "",
    },
    onSubmit: async (values) => {
     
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
   
    return;
  }

if(response.ok){
  formik.resetForm();
  setnotify(true);
}
 
  
  
 
} catch (error) {
  console.error("Request failed:", error);
  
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

const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      "Budgeting": "/displaybudget",
      "Financial Planning": "/Goals",
       "create budget": "/CreateBudget",
      "display Expenses": "/displayingExpense",
    };

    const route = routes[label];
    if (route) navigate(route);
  };

  const navItems = [
    { label: "Recurring Expense", icon: FaRedo },
    { label: "Budgeting", icon: FaWallet },
    { label: "Financial Planning", icon: FaChartPie },
    
    { label: "display Expenses", icon: FaReceipt},
    { label: "create budget", icon: FaPlusCircle },
  ];


  return (
   <div className="min-h-screen bg-[#f5f6ff] text-slate-800">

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
                budget Added Successfully!
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Your financial budget has been added.follow your budget regularly!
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
                    label === "create budget"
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
                
                "display Expenses": "/displayingExpense",
                 "create budget": "/CreateBudget",
              };
              const active = location.pathname === routes[label];
              const isAddExpense = label === "Add Expense";
              const shortLabel: Record<string, string> = {
                "Recurring Expense": "Recurring",
                "Budgeting": "Budget",
                "Financial Planning": "Planning",
                
                "display Expenses": "expenses",
                 "create budget": "create budget",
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
                            <option value="Yearly">Annually</option>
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