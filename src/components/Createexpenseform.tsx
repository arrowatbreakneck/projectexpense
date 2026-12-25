
import { useFormik } from "formik";
import { useState,useEffect} from "react";
import {  useNavigate } from "react-router-dom";
import {
  FaRedo,
  FaChartPie,
  FaWallet,
 
 FaPlusCircle ,
  FaReceipt,
 
} from "react-icons/fa";
// import ProfilePage from "./profilepage";
// import DisplayExpense from "./displayExpense";

const CreateExpense = () => {
  const [categories, setCategories] = useState([
    "Grocery",
    "Travel",
    "Entertainment",
    "Utilities",
  ]);
const navigate = useNavigate();
  const [showNewCategory, setShowNewCategory] = useState(false);
  const [notify,setnotify]=useState(false);

  useEffect(() => {
    if (!notify) return;

    const timer = window.setTimeout(() => {
      setnotify(false);
    }, 3500);

    return () => window.clearTimeout(timer);
  }, [notify]);

  const formik = useFormik({
    initialValues: {
      amount: "",
      date: "",
      category: "",
      newCategory: "",
    },
    onSubmit: async (values) => {
      try {
        const sendingValues = await fetch(
          "https://backend-projectexpense.onrender.com/api/exp/addingExpense",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(values),
          }
         
        );

        const messagefromserver = await sendingValues.json();
        if(messagefromserver.ok){
 formik.resetForm();
          setnotify(true);

        }
        console.log("data:", messagefromserver);
      } catch (error) {
        console.log("error");
      }
    },
  });

  

  const addCategory = () => {
    const newCat = formik.values.newCategory.trim();

    if (
      newCat &&
      !categories.some(
        (cat) => cat.toLowerCase() === newCat.toLowerCase()
      )
    ) {
      setCategories((prev) => [...prev, newCat]);
      formik.setFieldValue("category", newCat);
      formik.setFieldValue("newCategory", "");
      setShowNewCategory(false);
    }
  };
  const today = new Date();

const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const minDate = `${today.getFullYear()}-01-01`;
const maxDate = formatDate(today);

const handleNavigation = (label: string) => {
    const routes: Record<string, string> = {
      "Recurring Expense": "/getrecc",
      "Budgeting": "/displaybudget",
      "Financial Planning": "/Goals",
       "Add Expenses": "/CreateExpense",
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
    { label: "Add Expenses", icon: FaPlusCircle },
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
                your expense Added Successfully!
              </h3>
              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                Your financial expense has been added!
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
                    label === "Add Expenses"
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
                "Add Expenses": "/CreateExpense",
                "display Expenses": "/displayingExpense",
              };
              const active = location.pathname === routes[label];
              const isAddExpense = label === "Add Expense";
              const shortLabel: Record<string, string> = {
                "Recurring Expense": "Recurring",
                "Budgeting": "Budget",
                "Financial Planning": "Planning",
                "Add Expenses": "add expense",
                "display Expenses": "expenses",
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


<div className="bg-[#f5f6ff] px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8">
  <div className="mx-auto flex max-w-6xl justify-center">
    <a
      href="/displayingExpense"
      className="group flex w-full items-center justify-center gap-3
        rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600
        px-5 py-3.5 text-sm font-bold text-white
        shadow-lg shadow-indigo-600/20
        transition duration-300
        hover:-translate-y-1 hover:from-indigo-700 hover:to-violet-700
        hover:shadow-xl hover:shadow-indigo-600/25
        active:translate-y-0
        sm:w-auto sm:min-w-[240px] sm:px-8 sm:py-4 sm:text-base
        lg:min-w-[280px]"
    >
      <svg
        className="h-5 w-5 transition-transform group-hover:scale-110"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9h10M7 13h6M7 17h4" strokeLinecap="round" />
      </svg>

      <span>My Expenses</span>

      <svg
        className="h-4 w-4 transition-transform group-hover:translate-x-1"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path
          d="M5 12h14m-6-6 6 6-6 6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </a>
  </div>
</div>
      
      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* //bg */}
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-voilet-300/30 blur-3xl sm:h-96 sm:w-96" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
         {/* //introbox */}
          <section className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Smart money management
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Every expense,
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                a step forward.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-500 sm:text-lg lg:mx-0">
              Keep track of your spending, organize your purchases, and
              take control of your financial journey — one entry at a time.
            </p>

           {/* //leftside cards */}
            <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="5" width="18" height="15" rx="3" />
                    <path d="M3 10h18M7 15h3" strokeLinecap="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Track every rupee</h3>
                  <p className="mt-1 text-sm text-slate-500">Record your expenses in seconds.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M4 19V5m0 14h17M8 15l4-5 3 3 5-7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Build better habits</h3>
                  <p className="mt-1 text-sm text-slate-500">Stay mindful of your spending.</p>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 3 4.5 6v5c0 4.5 3.2 7.8 7.5 10 4.3-2.2 7.5-5.5 7.5-10V6z" strokeLinejoin="round" />
                    <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-bold text-slate-800">Your money, your way</h3>
                  <p className="mt-1 text-sm text-slate-500">Create categories that fit your life.</p>
                </div>
              </div>
            </div>
          </section>

          {/* //form card  */}
          <section className="mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_80px_-24px_rgba(49,46,129,0.22)]">
              {/* Card Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-5 py-7 text-white sm:px-8 sm:py-9">
                <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/20" />
                <div className="pointer-events-none absolute -bottom-20 right-20 h-36 w-36 rounded-full bg-white/15" />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-indigo-100">
                      YOUR FINANCES
                    </p>
                    <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      Create expense
                    </h2>
                    <p className="mt-2 text-sm text-indigo-100 sm:text-base">
                      Add a new transaction to your records.
                    </p>
                  </div>

                  {/* <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-inner sm:h-14 sm:w-14">
                    <svg className="h-7 w-7 sm:h-8 sm:w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                    </svg>
                  </div> */}
                </div>
              </div>

              {/* //forms section */}
              <form
                onSubmit={formik.handleSubmit}
                className="space-y-5 p-5 sm:space-y-6 sm:p-8"
              >
                
                <div>
                  <label htmlFor="amount" className="mb-2 block text-sm font-bold text-slate-700">
                    Expense amount
                  </label>
                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10">
                    <span className="pl-4 text-xl font-bold text-indigo-600">₹</span>
                    <input
                      id="amount"
                      type="number"
                      name="amount"
                      min="0"
                      step="any"
                      value={formik.values.amount}
                      onChange={formik.handleChange}
                      placeholder="0.00"
                      className="w-full min-w-0 bg-transparent px-3 py-3.5 text-lg font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                      required
                    />
                  </div>
                  <p className="mt-2 text-xs text-slate-400">
                    Enter the total amount you spent.
                  </p>
                </div>

                
                <div>
                 <label
  htmlFor="date"
  className="mb-2 block text-sm font-bold text-slate-700"
>
  Date of expense
</label>

<div className="relative">
  <input
    id="date"
    type="date"
    name="date"
    value={formik.values.date}
    onChange={formik.handleChange}
    min={minDate}
    max={maxDate}
    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
    required
  />
</div>
                </div>

                
                <div>
                  <label htmlFor="category" className="mb-2 block text-sm font-bold text-slate-700">
                    Expense category
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formik.values.category}
                    onChange={formik.handleChange}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    required
                  >
                    <option value="">Choose a category</option>
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-slate-400">
                      {categories.length} categories available
                    </span>

                    {!showNewCategory && (
                      <button
                        type="button"
                        onClick={() => setShowNewCategory(true)}
                        className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm font-bold text-indigo-600 transition hover:bg-indigo-50 hover:text-indigo-800"
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M12 5v14M5 12h14" strokeLinecap="round" />
                        </svg>
                        New category
                      </button>
                    )}
                  </div>
                </div>

                
                {showNewCategory && (
                  <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
                    <label htmlFor="newCategory" className="mb-2 block text-sm font-bold text-slate-700">
                      Create a category
                    </label>

                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        id="newCategory"
                        type="text"
                        name="newCategory"
                        value={formik.values.newCategory}
                        onChange={formik.handleChange}
                        placeholder="e.g. Shopping"
                        className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                      />

                      <button
                        type="button"
                        onClick={addCategory}
                        className="rounded-xl bg-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-600 active:scale-[0.98]"
                      >
                        Add category
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setShowNewCategory(false);
                        formik.setFieldValue("newCategory", "");
                      }}
                      className="mt-3 text-xs font-semibold text-slate-500 transition hover:text-slate-800"
                    >
                      Cancel
                    </button>
                  </div>
                )}

                
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-200 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-600/25 active:translate-y-0"
                >
                  <svg className="h-5 w-5 transition-transform group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14m-7-7 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Save expense
                </button>
                

                <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                  <svg className="h-4 w-4 shrink-0 text-emerald-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 3 4.5 6v5c0 4.5 3.2 7.8 7.5 10 4.3-2.2 7.5-5.5 7.5-10V6z" strokeLinejoin="round" />
                    <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Your financial journey starts with every entry.
                </p>
              </form>
            </div>
          </section>
        </div>

        
        <footer className="mx-auto mt-12 max-w-6xl border-t border-indigo-100/80 pt-6 text-center text-xs text-slate-400 sm:mt-16">
          © {new Date().getFullYear()} "{new Date().toTimeString()}" Finansio. Make every rupee count.
        </footer>
      </main>
    </div>
  );
};

export default CreateExpense;

