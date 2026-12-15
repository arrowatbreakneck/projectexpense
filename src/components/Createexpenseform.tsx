
import { useFormik } from "formik";
import { useState } from "react";
// import ProfilePage from "./profilepage";
// import DisplayExpense from "./displayExpense";

const CreateExpense = () => {
  const [categories, setCategories] = useState([
    "Grocery",
    "Travel",
    "Entertainment",
    "Utilities",
  ]);

  const [showNewCategory, setShowNewCategory] = useState(false);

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
 formik.resetForm()
        const messagefromserver = await sendingValues.json();
        console.log("data:", messagefromserver);
      } catch (error) {
        console.log("error");
      }
    },
  });

  // const handleRecurringExpense = async () => {
  // if (
  //   !formik.values.amount ||
  //   !formik.values.date ||
  //   !formik.values.category
  // ) {
  //   alert("Please enter the amount, date, and category first.");
  //   return;
  // }

  // const token = localStorage.getItem("token");

  // const recurringExpenseData = {
  //   ...formik.values,
  //   isRecurring: true,
  // };

  // try {
  //   const response = await fetch(
  //     "http://localhost:8000/api/exp/addingExpense",
  //     {
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //         Authorization: `Bearer ${token}`,
  //       },
  //       body: JSON.stringify(recurringExpenseData),
  //     }
  //   );

  //   const data = await response.json();

//     if (!response) {
//       throw new Error(
//         data.message || "Failed to save recurring expense"
//       );
//     }

//     alert("Recurring expense saved successfully!");
//     console.log("Recurring expense:", data);
//   } catch (error) {
//     console.log("Error saving recurring expense:", error);
//     alert( "Something went wrong.");
//   }
// };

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

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
  <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

    {/* App Logo */}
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

    {/* Back and Home Buttons */}
    <div className="flex items-center gap-2 sm:gap-3">

      {/* Back Button */}
      <button
        type="button"
        onClick={() => window.history.back()}
        className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-slate-200 transition duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white sm:px-5"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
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
        <span>Back</span>
      </button>

      {/* Home Button */}
      <a
        href="/profilePage"
        aria-label="Go to home page"
        className="group inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2.5 text-sm font-semibold text-slate-200 transition duration-200 hover:border-indigo-400/50 hover:bg-indigo-500/20 hover:text-white sm:px-5"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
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
        <span>Home</span>
      </a>

    </div>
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
                {/* <button
  type="button"
  onClick={handleRecurringExpense}
  className="group flex w-full items-center justify-center gap-2
    rounded-xl border-2 border-indigo-200 bg-white
    px-4 py-3.5 text-sm font-bold text-indigo-700
    shadow-sm transition duration-200
    hover:-translate-y-0.5 hover:border-indigo-400
    hover:bg-indigo-50 hover:shadow-md
    active:translate-y-0
    sm:px-5 sm:py-4 sm:text-base
    md:rounded-2xl
    lg:py-4"
>
  <svg
    className="h-5 w-5 shrink-0 transition-transform group-hover:rotate-[-20deg]"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <path
      d="M20 7v5h-5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M4.5 16a8 8 0 0 0 13.8 1.5L20 12M4 12V7h5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>

  <span>Save as recurring expense</span>
</button> */}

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

