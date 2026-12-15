import { useFormik } from "formik";

const FinancePlanning = () => {
  const formik = useFormik({
    initialValues: {
      goal: "",
      requiredAmount: "",
      duration: "",
    },
    onSubmit: async (values) => {
      try {
        const pushingGoals = await fetch(
          "https://backend-projectexpense.onrender.com/api/finplan/finplanning",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
            body: JSON.stringify(values),
          }
        );

        const data = await pushingGoals.json();
        console.log(data);
      } catch (error) {
        console.log("error in sending data");
      }
    },
  });

  return (
    <div className="min-h-screen bg-[#f5f6ff] text-slate-800">

      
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

      
      <main className="relative isolate min-h-[calc(100vh-72px)] overflow-hidden px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">

        
        <div className="pointer-events-none absolute -right-24 -top-20 -z-10 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="pointer-events-none absolute -bottom-24 -left-20 -z-10 h-72 w-72 rounded-full bg-indigo-300/30 blur-3xl sm:h-96 sm:w-96" />

        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">

          
          <section className="mx-auto w-full max-w-xl text-center lg:mx-0 lg:text-left">

            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 shadow-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Your financial future
            </span>

            <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              Dream big,
              <span className="block bg-gradient-to-r from-indigo-600 to-violet-500 bg-clip-text pb-2 text-transparent">
                plan smart.
              </span>
            </h1>

            <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-500 sm:text-lg lg:mx-0">
              Every great achievement starts with a goal. Set your financial
              targets, plan your savings, and turn your dreams into reality.
            </p>

            
            <div className="mt-8 grid grid-cols-1 gap-3 text-left sm:grid-cols-3 lg:grid-cols-1">

              <div className="flex items-center gap-4 rounded-2xl border border-white bg-white/70 p-4 shadow-sm backdrop-blur-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <svg
                    className="h-6 w-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <circle cx="12" cy="12" r="5" />
                    <circle cx="12" cy="12" r="1" />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Set clear goals
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Decide what you want to achieve.
                  </p>
                </div>
              </div>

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
                      d="M12 3v18m7-14H9a3 3 0 0 0 0 6h6a3 3 0 0 1 0 6H5"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Plan your savings
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Set a target amount for your dream.
                  </p>
                </div>
              </div>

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
                      d="M4 19V5m0 14h17M8 15l4-5 3 3 5-7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <h3 className="font-bold text-slate-800">
                    Achieve milestones
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    Turn small steps into big achievements.
                  </p>
                </div>
              </div>

            </div>

            {/* Motivation Card */}
            <div className="mt-6 rounded-2xl border border-indigo-100 bg-gradient-to-br from-indigo-50 to-violet-50 p-5 text-left">
              <div className="flex items-center gap-3">

                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                  ✨
                </div>

                <div>
                  <h3 className="font-bold text-indigo-900">
                    Small savings, big dreams!
                  </h3>

                  <p className="mt-1 text-sm leading-6 text-indigo-700">
                    Consistency matters more than the amount you save today.
                    Start with a goal and keep moving forward.
                  </p>
                </div>

              </div>
            </div>

          </section>

          
          <section className="mx-auto w-full max-w-xl">

            <div className="overflow-hidden rounded-3xl border border-white bg-white shadow-[0_24px_80px_-24px_rgba(49,46,129,0.22)]">

              
              <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 px-5 py-7 text-white sm:px-8 sm:py-9">

                <div className="pointer-events-none absolute -right-8 -top-16 h-48 w-48 rounded-full border-[24px] border-white/20" />

                <div className="pointer-events-none absolute -bottom-20 right-20 h-36 w-36 rounded-full bg-white/15" />

                <div className="relative">

                  <p className="text-sm font-medium text-indigo-100">
                    YOUR FINANCES
                  </p>

                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Set your financial goal
                  </h2>

                  <p className="mt-2 text-sm text-indigo-100 sm:text-base">
                    Define your target and create your future.
                  </p>

                </div>
              </div>

              
              <form
                onSubmit={formik.handleSubmit}
                className="space-y-5 p-5 sm:space-y-6 sm:p-8"
              >

               
                <div>
                  <label
                    htmlFor="goal"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    What is your financial goal?
                  </label>

                  <input
                    id="goal"
                    name="goal"
                    type="text"
                    value={formik.values.goal}
                    onChange={formik.handleChange}
                    placeholder="e.g. Buy a car, Dream home, Vacation"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    required
                  />

                  <p className="mt-2 text-xs text-slate-400">
                    Give your goal a name that inspires you.
                  </p>
                </div>

                
                <div>
                  <label
                    htmlFor="requiredAmount"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Target amount
                  </label>

                  <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-indigo-500 focus-within:bg-white focus-within:ring-4 focus-within:ring-indigo-500/10">

                    <span className="pl-4 text-xl font-bold text-indigo-600">
                      ₹
                    </span>

                    <input
                      id="requiredAmount"
                      name="requiredAmount"
                      type="number"
                      min="0"
                      step="any"
                      value={formik.values.requiredAmount}
                      onChange={formik.handleChange}
                      placeholder="0.00"
                      className="w-full min-w-0 bg-transparent px-3 py-3.5 text-lg font-semibold text-slate-800 outline-none placeholder:font-normal placeholder:text-slate-400"
                      required
                    />

                  </div>

                  <p className="mt-2 text-xs text-slate-400">
                    How much money do you need to achieve this goal?
                  </p>
                </div>

                
                <div>
                  <label
                    htmlFor="duration"
                    className="mb-2 block text-sm font-bold text-slate-700"
                  >
                    Goal duration
                  </label>

                  <select
                    id="duration"
                    name="duration"
                    value={formik.values.duration}
                    onChange={formik.handleChange}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-500/10"
                    required
                  >
                    <option value="">Select your timeline</option>
                    <option value="3 months">3 Months</option>
                    <option value="6 months">6 Months</option>
                    <option value="1 year">1 Year</option>
                    <option value="2 years">2 Years</option>
                    <option value="3 years">3 Years</option>
                    <option value="5 years">5 Years</option>
                    <option value="10 years">10 Years</option>
                  </select>

                  <p className="mt-2 text-xs text-slate-400">
                    Choose when you want to achieve your goal.
                  </p>
                </div>

                
                <div className="rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          d="M12 3v18m9-9H3"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>

                    <div className="min-w-0">

                      <p className="text-xs font-bold uppercase tracking-wider text-indigo-500">
                        Your target
                      </p>

                      <p className="mt-1 break-words text-lg font-extrabold text-indigo-900">
                        {formik.values.requiredAmount
                          ? `₹${Number(
                              formik.values.requiredAmount
                            ).toLocaleString("en-IN")}`
                          : "₹0"}
                      </p>

                    </div>

                  </div>

                  <div className="mt-3 border-t border-indigo-100 pt-3">

                    <p className="text-xs leading-5 text-indigo-700">
                      💡 Tip: Break your target into smaller monthly savings
                      milestones to make your goal easier to achieve.
                    </p>

                  </div>

                </div>

                
                <button
                  type="submit"
                  className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-5 py-4 text-base font-bold text-white shadow-lg shadow-indigo-600/20 transition duration-200 hover:-translate-y-0.5 hover:from-indigo-700 hover:to-violet-700 hover:shadow-xl active:translate-y-0"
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

                  Save financial goal
                </button>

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

                  Your goals, your future. Start planning today.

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

export default FinancePlanning;