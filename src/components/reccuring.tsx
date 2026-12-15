import { useFormik } from "formik";

const reccuringExpense = () => {
  const formik = useFormik({
    initialValues: {
      amount: "",
      numberofPayments: "",
      dateofEmi: "",
      EmiIntrivals: "",
    },

    onSubmit: async (values) => {
      try {
        const recurringFetch = await fetch(
          "https://backend-projectexpense.onrender.com/api/recc/addRecc",
          {
            method: "POST",
            headers: {
              "content-type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(values),
          }
        );

        const checkConsole = await recurringFetch.json();
        console.log(checkConsole);
      } catch (error) {
        console.log(error);
      }
    },
  });
  
  
const today = new Date();

const minDate = new Date(today);
minDate.setMonth(minDate.getMonth() - 2);

const maxDate = new Date(today);
maxDate.setMonth(maxDate.getMonth() + 2);


const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">
      {/* ================= NAVBAR ================= */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#111827] text-white shadow-lg">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Logo */}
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

          {/* Home */}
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
      </nav>

      {/* ================= YOUR GOALS BUTTON ================= */}
      <div className="bg-[#f5f6ff] px-4 pt-5 sm:px-6 sm:pt-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl justify-center">
        <a
  href="/displayRecc"
  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-300 hover:-translate-y-1 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-600/25 active:translate-y-0 sm:w-auto sm:min-w-[240px] sm:px-8 sm:py-4 sm:text-base lg:min-w-[280px]"
>
  {/* EMI Calendar Icon */}
  <svg
    className="h-6 w-6 transition-transform group-hover:scale-110"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="5" width="18" height="16" rx="2.5" />
    <path d="M16 3v4M8 3v4M3 10h18" />
    <path d="M12 13v5" />
    <path d="M14 14.5c-.5-.5-2.5-.7-3 0-.7 1 2.5 1 2.5 2s-2.5 1-3.5.2" />
  </svg>

  <span>Your EMI's</span>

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

      {/* ================= MAIN ================= */}
      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* ================= LEFT INTRO ================= */}
          <section className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Smart money management
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Plan your payments,
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                stay financially ready.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-500 sm:text-lg lg:mx-0">
              Set up your recurring expenses once and keep your regular
              payments organized. Manage EMIs and scheduled payments without
              missing important expenses.
            </p>

            {/* Feature cards */}
            <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3 lg:grid-cols-1">
              {/* Card 1 */}
              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="5" width="18" height="15" rx="3" />
                    <path
                      d="M3 10h18M7 15h3"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Track your EMIs
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Keep recurring payments organized.
                  </p>
                </div>
              </div>

              {/* Card 2 */}
              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path
                      d="M4 19V5m0 14h17M8 15l4-5 3 3 5-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Plan ahead
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Know when your next payment is due.
                  </p>
                </div>
              </div>

              {/* Card 3 */}
              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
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
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Stay in control
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    Make recurring expenses easier to manage.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ================= FORM CARD ================= */}
          <section className="mx-auto w-full max-w-xl">
            <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_80px_-24px_rgba(49,46,129,0.22)]">

              {/* Form Header */}
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-5 py-7 text-white sm:px-8 sm:py-9">
                <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/20" />

                <div className="pointer-events-none absolute -bottom-20 right-20 h-36 w-36 rounded-full bg-white/15" />

                <div className="relative flex items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-indigo-100">
                      RECURRING EXPENSE
                    </p>

                    <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                      Create recurring expense
                    </h2>

                    <p className="mt-2 text-sm text-indigo-100 sm:text-base">
                      Set up your EMI or scheduled payment.
                    </p>
                  </div>

                  {/* Recurring icon */}
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-inner sm:h-14 sm:w-14">
                    <svg
                      className="h-7 w-7 sm:h-8 sm:w-8"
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
                        d="M4.5 16a8 8 0 0 0 13.8 1.5L20 12"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M4 12V7h5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      <path
                        d="M4 7a8 8 0 0 1 13.8-1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* ================= FORMIK FORM ================= */}
              <form
                onSubmit={formik.handleSubmit}
                className="space-y-5 p-5 sm:space-y-6 sm:p-8"
              >
                {/* Amount */}
                <div>
                  <label
                    htmlFor="amount"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    EMI / Expense amount
                  </label>

                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10">
                    <span className="pl-4 text-xl font-bold text-indigo-600">
                      ₹
                    </span>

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
                    Enter the amount that will be paid each time.
                  </p>
                </div>

                {/* Number of payments */}
                <div>
                  <label
                    htmlFor="numberofPayments"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Number of payments
                  </label>

                  <div className="relative">
                    <input
                      id="numberofPayments"
                      type="number"
                      name="numberofPayments"
                      min="1"
                      value={formik.values.numberofPayments}
                      onChange={formik.handleChange}
                      placeholder="e.g. 12"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                      required
                    />
                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    Enter how many times this payment should occur.
                  </p>
                </div>

                {/* Date */}
                <div>
                 <label
  htmlFor="dateofEmi"
  className="mb-2 block text-sm font-bold text-slate-700"
>
  Date of first EMI
</label>

<input
  id="dateofEmi"
  type="date"
  name="dateofEmi"
  value={formik.values.dateofEmi}
  onChange={formik.handleChange}
  min={formatDate(minDate)}
  max={formatDate(maxDate)}
  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
  required
/>

                  <p className="mt-2 text-xs text-slate-400">
                    Select the date when the first payment is due.
                  </p>
                </div>

                {/* EMI Interval */}
                <div>
                  <label
                    htmlFor="EmiIntrivals"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    EMI interval
                  </label>

                  <select
                    id="EmiIntrivals"
                    name="EmiIntrivals"
                    value={formik.values.EmiIntrivals}
                    onChange={formik.handleChange}
                    className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm font-medium text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    required
                  >
                    <option value="">
                      Choose payment interval
                    </option>

                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="yearly">Yearly</option>
                  </select>

                  <p className="mt-2 text-xs text-slate-400">
                    Choose how frequently the expense should be added.
                  </p>
                </div>

                {/* Summary */}
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          d="M12 6v6l4 2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <circle cx="12" cy="12" r="8.5" />
                      </svg>
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-slate-800">
                        Recurring payment
                      </h3>

                      <p className="mt-1 text-xs leading-5 text-slate-500">
                        Your payment schedule will use the amount, first EMI
                        date, number of payments, and interval entered above.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-200 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl hover:shadow-indigo-600/25 active:translate-y-0"
                >
                  <svg
                    className="h-5 w-5 transition-transform group-hover:scale-110"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path
                      d="M5 12h14m-7-7 7 7-7 7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  Save recurring expense
                </button>

                {/* Bottom message */}
                <p className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
                  <svg
                    className="h-4 w-4 shrink-0 text-emerald-500"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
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

                  Plan today. Stay prepared for tomorrow.
                </p>
              </form>
            </div>
          </section>
        </div>

        {/* Footer */}
        <footer className="mx-auto mt-12 max-w-6xl border-t border-indigo-100/80 pt-6 text-center text-xs text-slate-400 sm:mt-16">
          © {new Date().getFullYear()} Finansio. Make every rupee count.
        </footer>
      </main>
    </div>
  );
};

export default reccuringExpense;